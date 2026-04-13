<template>
  <Teleport to="body">
    <Transition name="overlay">
      <div v-if="modelValue" class="fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" @click.self="close">
        <Transition name="panel">
          <div v-if="modelValue"
            class="relative bg-white rounded-2xl w-full max-w-[480px] p-8 shadow-[0_25px_60px_rgba(0,0,0,0.2)] max-h-[90vh] overflow-y-auto">

            <!-- Close -->
            <button @click="close" aria-label="Close"
              class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 border-none cursor-pointer flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-all duration-150">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>

            <!-- Logo -->
            <div class="flex items-center gap-2 mb-6">
              <div class="w-9 h-9 rounded-[10px] bg-teal-600 flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
                  <path d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
                </svg>
              </div>
              <span class="text-[18px] font-bold text-slate-900 tracking-tight">
                SerBisyo<span class="text-teal-600">Now</span>
              </span>
            </div>

            <!-- Tabs -->
            <div class="flex gap-0 bg-slate-100 rounded-[10px] p-1 mb-6">
              <button
                :class="['flex-1 py-2 px-4 rounded-lg text-sm font-semibold cursor-pointer border-none transition-all duration-200',
                  activeTab === 'login'
                    ? 'bg-white text-slate-900 shadow-sm shadow-slate-900/10'
                    : 'bg-transparent text-slate-500 hover:text-slate-700']"
                @click="switchTab('login')">Sign In</button>
              <button
                :class="['flex-1 py-2 px-4 rounded-lg text-sm font-semibold cursor-pointer border-none transition-all duration-200',
                  activeTab === 'register'
                    ? 'bg-white text-slate-900 shadow-sm shadow-slate-900/10'
                    : 'bg-transparent text-slate-500 hover:text-slate-700']"
                @click="switchTab('register')">Create Account</button>
            </div>

            <!-- ── LOGIN ── -->
            <Transition name="form-slide" mode="out-in">
              <form v-if="activeTab === 'login'" key="login" @submit.prevent="handleLogin" class="flex flex-col gap-4">
                <div class="mb-1">
                  <h2 class="text-[22px] font-bold text-slate-900 mb-1">Welcome back</h2>
                  <p class="text-sm text-slate-500">Sign in to your account to continue</p>
                </div>

                <div class="flex flex-col gap-1.5">
                  <label class="text-[13px] font-semibold text-slate-700">Email address</label>
                  <input v-model="login.email" type="email" placeholder="you@email.com"
                    autocomplete="email" required :disabled="loading"
                    class="h-11 px-3.5 border border-slate-200 rounded-[10px] text-sm text-slate-900 bg-white outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-teal-500 focus:ring-3 focus:ring-teal-500/10 disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed w-full" />
                </div>

                <div class="flex flex-col gap-1.5">
                  <label class="text-[13px] font-semibold text-slate-700">Password</label>
                  <div class="relative">
                    <input v-model="login.password" :type="showPw ? 'text' : 'password'"
                      placeholder="Enter your password" autocomplete="current-password"
                      required :disabled="loading"
                      class="h-11 px-3.5 pr-11 border border-slate-200 rounded-[10px] text-sm text-slate-900 bg-white outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-teal-500 focus:ring-3 focus:ring-teal-500/10 disabled:bg-slate-50 disabled:cursor-not-allowed w-full" />
                    <button type="button" tabindex="-1" @click="showPw = !showPw"
                      class="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600 transition-colors p-0 flex">
                      <svg v-if="!showPw" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                      </svg>
                      <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Error -->
                <Transition name="fade-up">
                  <div v-if="error" class="flex items-center gap-2 px-3.5 py-2.5 rounded-[10px] bg-red-50 border border-red-100 text-red-600 text-[13px]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="flex-shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {{ error }}
                  </div>
                </Transition>

                <button type="submit" :disabled="loading"
                  class="h-12 rounded-xl bg-teal-600 text-white border-none text-[15px] font-bold cursor-pointer flex items-center justify-center gap-2 hover:bg-teal-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 mt-1">
                  <svg v-if="loading" class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
                  {{ loading ? 'Signing in…' : 'Sign In' }}
                </button>

                <p class="text-[13px] text-slate-500 text-center">
                  Don't have an account?
                  <button type="button" @click="switchTab('register')"
                    class="bg-transparent border-none text-teal-600 font-bold cursor-pointer hover:underline p-0">Create one free</button>
                </p>
              </form>

              <!-- ── REGISTER ── -->
              <form v-else key="register" @submit.prevent="handleRegister" class="flex flex-col gap-4">
                <div class="mb-1">
                  <h2 class="text-[22px] font-bold text-slate-900 mb-1">Join SerBisyoNow</h2>
                  <p class="text-sm text-slate-500">Create your free account in seconds</p>
                </div>

                <!-- Role picker -->
                <div class="flex flex-col gap-1.5">
                  <label class="text-[13px] font-semibold text-slate-700">I want to…</label>
                  <div class="grid grid-cols-2 gap-2.5">
                    <button type="button"
                      :class="['flex flex-col items-start gap-0.5 p-3.5 rounded-xl border bg-white cursor-pointer text-left transition-all duration-150',
                        reg.role === 'customer'
                          ? 'border-teal-500 bg-teal-50 shadow-[0_0_0_3px_rgba(13,148,136,0.15)]'
                          : 'border-slate-200 hover:border-teal-300 hover:bg-teal-50/50']"
                      @click="reg.role = 'customer'">
                      <span class="text-[22px] mb-1">🏠</span>
                      <span class="text-sm font-bold text-slate-900">Hire Workers</span>
                      <span class="text-xs text-slate-500">Post jobs, get bids</span>
                    </button>
                    <button type="button"
                      :class="['flex flex-col items-start gap-0.5 p-3.5 rounded-xl border bg-white cursor-pointer text-left transition-all duration-150',
                        reg.role === 'worker'
                          ? 'border-teal-500 bg-teal-50 shadow-[0_0_0_3px_rgba(13,148,136,0.15)]'
                          : 'border-slate-200 hover:border-teal-300 hover:bg-teal-50/50']"
                      @click="reg.role = 'worker'">
                      <span class="text-[22px] mb-1">🔧</span>
                      <span class="text-sm font-bold text-slate-900">Find Work</span>
                      <span class="text-xs text-slate-500">Offer my skills</span>
                    </button>
                  </div>
                </div>

                <!-- Name + Phone -->
                <div class="grid grid-cols-2 gap-3 max-[400px]:grid-cols-1">
                  <div class="flex flex-col gap-1.5">
                    <label class="text-[13px] font-semibold text-slate-700">Full Name</label>
                    <input v-model="reg.fullName" type="text" placeholder="Juan dela Cruz"
                      autocomplete="name" required :disabled="loading"
                      class="h-11 px-3.5 border border-slate-200 rounded-[10px] text-sm text-slate-900 bg-white outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-teal-500 focus:ring-3 focus:ring-teal-500/10 disabled:bg-slate-50 disabled:cursor-not-allowed w-full" />
                  </div>
                  <div class="flex flex-col gap-1.5">
                    <label class="text-[13px] font-semibold text-slate-700">
                      Phone <span class="font-normal text-slate-400">(optional)</span>
                    </label>
                    <input v-model="reg.phone" type="tel" placeholder="+63 9XX XXX XXXX"
                      autocomplete="tel" :disabled="loading"
                      class="h-11 px-3.5 border border-slate-200 rounded-[10px] text-sm text-slate-900 bg-white outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-teal-500 focus:ring-3 focus:ring-teal-500/10 disabled:bg-slate-50 disabled:cursor-not-allowed w-full" />
                  </div>
                </div>

                <!-- Email -->
                <div class="flex flex-col gap-1.5">
                  <label class="text-[13px] font-semibold text-slate-700">Email address</label>
                  <input v-model="reg.email" type="email" placeholder="you@email.com"
                    autocomplete="email" required :disabled="loading"
                    class="h-11 px-3.5 border border-slate-200 rounded-[10px] text-sm text-slate-900 bg-white outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-teal-500 focus:ring-3 focus:ring-teal-500/10 disabled:bg-slate-50 disabled:cursor-not-allowed w-full" />
                </div>

                <!-- Password -->
                <div class="flex flex-col gap-1.5">
                  <label class="text-[13px] font-semibold text-slate-700">Password</label>
                  <div class="relative">
                    <input v-model="reg.password" :type="showPw ? 'text' : 'password'"
                      placeholder="Minimum 6 characters" autocomplete="new-password"
                      required minlength="6" :disabled="loading"
                      class="h-11 px-3.5 pr-11 border border-slate-200 rounded-[10px] text-sm text-slate-900 bg-white outline-none transition-all duration-150 placeholder:text-slate-400 focus:border-teal-500 focus:ring-3 focus:ring-teal-500/10 disabled:bg-slate-50 disabled:cursor-not-allowed w-full" />
                    <button type="button" tabindex="-1" @click="showPw = !showPw"
                      class="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-slate-400 hover:text-slate-600 transition-colors p-0 flex">
                      <svg v-if="!showPw" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                      </svg>
                      <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    </button>
                  </div>
                  <!-- Strength bar -->
                  <div class="flex gap-1 mt-1">
                    <div v-for="i in 4" :key="i"
                      class="flex-1 h-[3px] rounded-full transition-all duration-300"
                      :style="{ background: i <= pwStrength ? pwColor : '#e2e8f0' }"></div>
                  </div>
                  <Transition name="fade-up">
                    <p v-if="reg.password" class="text-xs font-medium mt-0.5" :style="{ color: pwColor }">{{ pwLabel }}</p>
                  </Transition>
                </div>

                <!-- Error / Success -->
                <Transition name="fade-up">
                  <div v-if="error" class="flex items-center gap-2 px-3.5 py-2.5 rounded-[10px] bg-red-50 border border-red-100 text-red-600 text-[13px]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="flex-shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    {{ error }}
                  </div>
                </Transition>
                <Transition name="fade-up">
                  <div v-if="successMsg" class="flex items-center gap-2 px-3.5 py-2.5 rounded-[10px] bg-green-50 border border-green-100 text-green-700 text-[13px]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="flex-shrink-0"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    {{ successMsg }}
                  </div>
                </Transition>

                <button type="submit" :disabled="loading || !reg.role"
                  class="h-12 rounded-xl bg-teal-600 text-white border-none text-[15px] font-bold cursor-pointer flex items-center justify-center gap-2 hover:bg-teal-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 mt-1">
                  <svg v-if="loading" class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
                  {{ loading ? 'Creating account…' : 'Create Account' }}
                </button>

                <p class="text-xs text-slate-400 text-center">
                  By signing up you agree to our
                  <a href="#" class="text-teal-600 no-underline hover:underline">Terms</a> and
                  <a href="#" class="text-teal-600 no-underline hover:underline">Privacy Policy</a>.
                </p>

                <p class="text-[13px] text-slate-500 text-center">
                  Already have an account?
                  <button type="button" @click="switchTab('login')"
                    class="bg-transparent border-none text-teal-600 font-bold cursor-pointer hover:underline p-0">Sign in</button>
                </p>
              </form>
            </Transition>

          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useAuth } from '../stores/auth'

const props = defineProps({
  modelValue: Boolean,
  initialTab: { type: String, default: 'login' },
})
const emit = defineEmits(['update:modelValue', 'success'])

const auth       = useAuth()
const activeTab  = ref(props.initialTab)
const showPw     = ref(false)
const loading    = ref(false)
const error      = ref('')
const successMsg = ref('')

const login = reactive({ email: '', password: '' })
const reg   = reactive({ fullName: '', email: '', phone: '', password: '', role: 'customer' })

watch(() => props.initialTab, v => { activeTab.value = v })
watch(() => props.modelValue, v => { if (v) { error.value = ''; successMsg.value = '' } })

function close() { emit('update:modelValue', false) }
function switchTab(tab) { activeTab.value = tab; error.value = ''; successMsg.value = '' }

const pwStrength = computed(() => {
  const p = reg.password
  if (!p) return 0
  let s = 0
  if (p.length >= 6)  s++
  if (p.length >= 10) s++
  if (/[A-Z]/.test(p) && /[0-9]/.test(p)) s++
  if (/[^A-Za-z0-9]/.test(p)) s++
  return s
})
const pwColor = computed(() => ['#ef4444','#f97316','#eab308','#10b981'][pwStrength.value - 1] || '#d1d5db')
const pwLabel = computed(() => ['Weak','Fair','Good','Strong'][pwStrength.value - 1] || '')

async function handleLogin() {
  error.value = ''
  loading.value = true
  const { error: err } = await auth.signIn({ email: login.email, password: login.password })
  loading.value = false
  if (err) {
    error.value = err.message?.includes('Invalid login') ? 'Incorrect email or password.' : (err.message || 'Sign in failed.')
    return
  }
  emit('success')
}

async function handleRegister() {
  error.value = ''
  if (!reg.role) { error.value = 'Please choose whether you want to hire or find work.'; return }
  loading.value = true
  const { error: err, needsConfirmation } = await auth.signUp({
    email:    reg.email,
    password: reg.password,
    fullName: reg.fullName,
    phone:    reg.phone,
    role:     reg.role,
  })
  loading.value = false
  if (err) {
    error.value = err.message?.includes('already registered') ? 'This email is already registered. Try signing in.' : (err.message || 'Registration failed.')
    return
  }
  if (needsConfirmation) {
    successMsg.value = '✓ Account created! Check your email to confirm, then sign in.'
    setTimeout(() => switchTab('login'), 3000)
  } else {
    emit('success')
  }
}
</script>

<style scoped>
/* Overlay transition */
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.2s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

/* Panel transition */
.panel-enter-active {
  transition: opacity 0.2s ease, transform 0.25s cubic-bezier(.16,1,.3,1);
}
.panel-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.panel-enter-from, .panel-leave-to {
  opacity: 0;
  transform: scale(0.96) translateY(8px);
}

/* Form slide transition (tab switch) */
.form-slide-enter-active {
  transition: opacity 0.2s ease, transform 0.22s cubic-bezier(.16,1,.3,1);
}
.form-slide-leave-active {
  transition: opacity 0.12s ease, transform 0.12s ease;
}
.form-slide-enter-from {
  opacity: 0;
  transform: translateX(16px);
}
.form-slide-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}

/* Fade up for error/success messages */
.fade-up-enter-active {
  transition: opacity 0.2s ease, transform 0.2s cubic-bezier(.16,1,.3,1);
}
.fade-up-leave-active {
  transition: opacity 0.12s ease, transform 0.12s ease;
}
.fade-up-enter-from, .fade-up-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* Focus ring for inputs */
input:focus {
  box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.12);
}

/* Spin animation */
@keyframes spin {
  to { transform: rotate(360deg); }
}
.animate-spin {
  animation: spin 0.8s linear infinite;
}
</style>