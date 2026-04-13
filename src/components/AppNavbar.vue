<template>
  <header class="navbar">
    <div class="navbar-inner">

      <!-- Logo -->
      <RouterLink to="/" class="navbar-logo">
        <div class="logo-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
            <path d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
          </svg>
        </div>
        <span class="logo-text">SerBisyo<span>Now</span></span>
      </RouterLink>

      <!-- Desktop nav -->
      <nav class="navbar-nav">
        <RouterLink to="/browse" class="nav-link">Find Workers</RouterLink>
        <RouterLink to="/post-job" class="nav-link">Post a Job</RouterLink>
        <a href="/#how-it-works" class="nav-link">How It Works</a>
      </nav>

      <!-- Right side -->
      <div class="navbar-right">
        <!-- Auth loading shimmer -->
        <div v-if="auth.state.loading" class="nav-shimmer"></div>

        <!-- Logged in -->
        <template v-else-if="auth.state.user">
          <RouterLink to="/post-job" class="btn-post hidden sm:flex">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
            Post a Job
          </RouterLink>

          <!-- User dropdown -->
          <div class="user-menu" ref="dropdownRef">
            <button class="user-trigger" @click="dropdownOpen = !dropdownOpen">
              <div class="user-avatar">
                <img v-if="auth.state.profile?.avatar_url" :src="auth.state.profile.avatar_url" alt="avatar" />
                <span v-else>{{ initials }}</span>
              </div>
              <span class="user-name">{{ firstName }}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                :style="{ transform: dropdownOpen ? 'rotate(180deg)' : '', transition: 'transform .2s' }">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>

            <Transition name="drop">
              <div v-if="dropdownOpen" class="dropdown">
                <div class="dropdown-header">
                  <div class="dropdown-name">{{ displayName }}</div>
                  <div class="dropdown-role">
                    {{ auth.state.role === 'worker' ? '🔧 Worker Account' : '🏠 Customer Account' }}
                  </div>
                </div>
                <RouterLink to="/dashboard" class="dropdown-item" @click="dropdownOpen = false">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                  Dashboard
                </RouterLink>
                <RouterLink to="/browse" class="dropdown-item" @click="dropdownOpen = false">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                  Find Workers
                </RouterLink>
                <RouterLink to="/post-job" class="dropdown-item" @click="dropdownOpen = false">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                  Post a Job
                </RouterLink>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item danger" @click="handleSignOut">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                  Sign Out
                </button>
              </div>
            </Transition>
          </div>
        </template>

        <!-- Logged out -->
        <template v-else>
          <button class="btn-login" @click="auth.requestLogin('login')">Sign In</button>
          <button class="btn-signup" @click="auth.requestLogin('register')">Get Started</button>
        </template>

        <!-- Mobile hamburger -->
        <button class="hamburger" @click="mobileOpen = !mobileOpen" aria-label="Menu">
          <span :class="['bar', mobileOpen && 'open']"></span>
          <span :class="['bar', mobileOpen && 'open']"></span>
          <span :class="['bar', mobileOpen && 'open']"></span>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition name="mobile">
      <div v-if="mobileOpen" class="mobile-menu">
        <RouterLink to="/"         class="mobile-item" @click="mobileOpen = false">Home</RouterLink>
        <RouterLink to="/browse"   class="mobile-item" @click="mobileOpen = false">Find Workers</RouterLink>
        <RouterLink to="/post-job" class="mobile-item" @click="mobileOpen = false">Post a Job</RouterLink>
        <RouterLink v-if="auth.state.user" to="/dashboard" class="mobile-item" @click="mobileOpen = false">Dashboard</RouterLink>
        <div class="mobile-divider"></div>
        <template v-if="!auth.state.user">
          <button class="mobile-item" @click="auth.requestLogin('login'); mobileOpen = false">Sign In</button>
          <button class="mobile-item accent" @click="auth.requestLogin('register'); mobileOpen = false">Create Account</button>
        </template>
        <template v-else>
          <button class="mobile-item danger" @click="handleSignOut">Sign Out</button>
        </template>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuth } from '../stores/auth'

const auth         = useAuth()
const router       = useRouter()
const mobileOpen   = ref(false)
const dropdownOpen = ref(false)
const dropdownRef  = ref(null)

const displayName = computed(() =>
  auth.state.profile?.full_name || auth.state.user?.email?.split('@')[0] || 'User'
)
const firstName = computed(() => displayName.value.split(' ')[0])
const initials  = computed(() =>
  displayName.value.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
)

async function handleSignOut() {
  dropdownOpen.value = false
  mobileOpen.value   = false
  await auth.signOut()
  router.push('/')
}

function onOutside(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) dropdownOpen.value = false
}
onMounted(()  => document.addEventListener('mousedown', onOutside))
onUnmounted(() => document.removeEventListener('mousedown', onOutside))
</script>

<style scoped>
.navbar {
  position: fixed; top: 0; inset-x: 0; z-index: 100;
  background: #fff; border-bottom: 1px solid #f1f5f9;
  height: 60px;
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
}

/* Logo */
.navbar-logo { display: flex; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; }
.logo-icon {
  width: 32px; height: 32px; border-radius: 8px; background: #0d9488;
  display: flex; align-items: center; justify-content: center;
}
.logo-text { font-size: 17px; font-weight: 800; color: #0f172a; letter-spacing: -.3px; }
.logo-text span { color: #0d9488; }

/* Nav */
.navbar-nav { display: none; align-items: center; gap: 4px; }
@media (min-width: 768px) { .navbar-nav { display: flex; } }
.nav-link {
  padding: 6px 12px; border-radius: 8px;
  font-size: 14px; font-weight: 500; color: #475569;
  text-decoration: none; transition: all .15s;
}
.nav-link:hover { background: #f8fafc; color: #0f172a; }
.nav-link.router-link-active { color: #0d9488; background: #f0fdfa; }

/* Right */
.navbar-right { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.nav-shimmer {
  width: 100px; height: 32px; border-radius: 8px;
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 200% 100%; animation: shimmer 1.2s infinite;
}
@keyframes shimmer { to { background-position: -200% 0; } }

.btn-post {
  display: flex; align-items: center; gap: 6px;
  padding: 8px 14px; border-radius: 8px;
  background: #0d9488; color: #fff; border: none;
  font-size: 13px; font-weight: 700; cursor: pointer; text-decoration: none;
  transition: background .15s;
}
.btn-post:hover { background: #0f766e; }

.btn-login {
  padding: 8px 16px; border-radius: 8px; border: 1.5px solid #e2e8f0;
  background: #fff; color: #0f172a; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: all .15s;
}
.btn-login:hover { border-color: #cbd5e1; background: #f8fafc; }

.btn-signup {
  padding: 8px 16px; border-radius: 8px; border: none;
  background: #0d9488; color: #fff; font-size: 14px; font-weight: 700;
  cursor: pointer; transition: background .15s;
}
.btn-signup:hover { background: #0f766e; }

/* User menu */
.user-menu { position: relative; }
.user-trigger {
  display: flex; align-items: center; gap: 8px;
  padding: 6px 10px; border-radius: 10px; border: 1.5px solid #f1f5f9;
  background: #fff; cursor: pointer; transition: all .15s;
}
.user-trigger:hover { border-color: #e2e8f0; background: #f8fafc; }
.user-avatar {
  width: 30px; height: 30px; border-radius: 50%; overflow: hidden;
  background: #ccfbf1; display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; color: #0f766e; flex-shrink: 0;
}
.user-avatar img { width: 100%; height: 100%; object-fit: cover; }
.user-name { font-size: 13px; font-weight: 600; color: #0f172a; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Dropdown */
.dropdown {
  position: absolute; right: 0; top: calc(100% + 8px);
  width: 220px; background: #fff; border-radius: 14px;
  border: 1px solid #f1f5f9; box-shadow: 0 10px 40px rgba(0,0,0,.12);
  overflow: hidden; z-index: 200;
}
.dropdown-header { padding: 12px 16px 10px; border-bottom: 1px solid #f8fafc; }
.dropdown-name { font-size: 14px; font-weight: 700; color: #0f172a; }
.dropdown-role { font-size: 12px; color: #64748b; margin-top: 2px; }
.dropdown-item {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 16px; font-size: 14px; color: #374151; font-weight: 500;
  text-decoration: none; background: none; border: none; width: 100%;
  text-align: left; cursor: pointer; transition: background .12s;
}
.dropdown-item:hover { background: #f8fafc; }
.dropdown-item.danger { color: #dc2626; }
.dropdown-item.danger:hover { background: #fef2f2; }
.dropdown-divider { height: 1px; background: #f1f5f9; margin: 4px 0; }
.drop-enter-active { transition: opacity .15s, transform .15s cubic-bezier(.16,1,.3,1); }
.drop-leave-active { transition: opacity .1s; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-6px); }

/* Hamburger */
.hamburger { display: flex; flex-direction: column; gap: 4px; padding: 6px; background: none; border: none; cursor: pointer; }
@media (min-width: 768px) { .hamburger { display: none; } }
.bar { width: 20px; height: 2px; background: #374151; border-radius: 1px; transition: all .2s; }

/* Mobile menu */
.mobile-menu {
  position: absolute; top: 60px; inset-x: 0;
  background: #fff; border-bottom: 1px solid #f1f5f9;
  padding: .5rem; z-index: 90;
}
.mobile-item {
  display: block; width: 100%; text-align: left;
  padding: 12px 16px; border-radius: 10px; border: none;
  font-size: 15px; font-weight: 500; color: #374151; background: none;
  cursor: pointer; text-decoration: none; transition: background .12s;
}
.mobile-item:hover { background: #f8fafc; }
.mobile-item.accent { color: #0d9488; font-weight: 700; }
.mobile-item.danger { color: #dc2626; }
.mobile-divider { height: 1px; background: #f1f5f9; margin: 4px 0; }
.mobile-enter-active, .mobile-leave-active { transition: opacity .15s; }
.mobile-enter-from, .mobile-leave-to { opacity: 0; }
</style>
