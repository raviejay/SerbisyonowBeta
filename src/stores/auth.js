// src/stores/auth.js
// ROOT FIXES:
//   1. Login stuck loading → we relied on signIn return value but Supabase sometimes
//      fires onAuthStateChange BEFORE the promise resolves, causing a race. Now we
//      let onAuthStateChange be the single source of truth for all state changes.
//   2. Logout broken → signOut() must await supabase.auth.signOut() AND manually
//      clear state immediately, not wait for the event (event may not fire if session
//      was already invalid).
//   3. Register flow → after signUp, if session is returned immediately (email confirm
//      disabled) we handle it; if confirmation required we show the right message.

import { reactive } from 'vue'
import { supabase } from '../lib/supabase'

const state = reactive({
  user:          null,
  profile:       null,
  role:          null,
  loading:       true,
  showAuthModal: false,
  authTab:       'login',
})

let _initialized = false

async function init() {
  if (_initialized) return
  _initialized = true

  // Restore session from storage
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.user) {
    await _loadProfile(session.user)
  }
  state.loading = false

  // Single listener for all auth state changes
  supabase.auth.onAuthStateChange(async (event, session) => {
    if (event === 'SIGNED_IN' && session?.user) {
      await _loadProfile(session.user)
      state.loading      = false
      state.showAuthModal = false
    } else if (event === 'SIGNED_OUT') {
      _clearState()
    } else if (event === 'TOKEN_REFRESHED' && session?.user) {
      state.user    = session.user
      state.loading = false
    } else if (event === 'USER_UPDATED' && session?.user) {
      await _loadProfile(session.user)
      state.loading = false
    }
  })
}

async function _loadProfile(user) {
  state.user = user
  try {
    const [profileRes, roleRes] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('user_roles').select('role').eq('user_id', user.id).single(),
    ])
    state.profile = profileRes.data ?? null
    state.role    = roleRes.data?.role ?? 'customer'
  } catch {
    state.profile = null
    state.role    = 'customer'
  }
}

function _clearState() {
  state.user    = null
  state.profile = null
  state.role    = null
  state.loading = false
}

// ─── Public actions ───────────────────────────────────────────────────────────

async function signIn({ email, password }) {
  state.loading = true
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    state.loading = false
    return { data: null, error }
  }
  // onAuthStateChange SIGNED_IN will fire and call _loadProfile → sets loading false
  // But as a safety net, cap loading at 5s
  const timeout = setTimeout(() => { state.loading = false }, 5000)
  // If session already returned (fast path), clear timeout early via the event
  if (data?.session) clearTimeout(timeout)
  return { data, error: null }
}

async function signUp({ email, password, fullName, phone, role }) {
  state.loading = true
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, phone, role } },
  })
  if (error) {
    state.loading = false
    return { data: null, error }
  }
  // If email confirmation disabled → session returned → onAuthStateChange fires
  // If confirmation required → no session → show message
  if (!data.session) {
    state.loading = false
  }
  return { data, error: null, needsConfirmation: !data.session }
}

async function signOut() {
  // Immediately clear state so UI updates right away (don't wait for event)
  _clearState()
  try {
    await supabase.auth.signOut()
  } catch {
    // Already cleared above, ignore errors
  }
}

async function updateProfile(updates) {
  if (!state.user) return { error: new Error('Not authenticated') }
  const { data, error } = await supabase
    .from('profiles')
    .upsert({ id: state.user.id, ...updates, updated_at: new Date().toISOString() })
    .select()
    .single()
  if (!error && data) state.profile = data
  return { data, error }
}

function requestLogin(tab = 'login') {
  state.authTab       = tab
  state.showAuthModal = true
}

function closeAuthModal() {
  state.showAuthModal = false
}

export function useAuth() {
  return { state, init, signIn, signUp, signOut, updateProfile, requestLogin, closeAuthModal }
}
