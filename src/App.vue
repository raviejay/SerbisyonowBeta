<template>
  <div id="app">
    <AppNavbar />
    <RouterView />

    <!-- Global Auth Modal -->
    <AuthModal
      :model-value="auth.state.showAuthModal"
      :initial-tab="auth.state.authTab"
      @update:model-value="v => { if (!v) auth.closeAuthModal() }"
      @success="auth.closeAuthModal()"
    />

    <!-- Footer -->
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <div class="logo-icon-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
                  <path d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>
                </svg>
              </div>
              <span>SerBisyo<span>Now</span></span>
            </div>
            <p>Hanap ng tapat na trabahador, madali na! Serving Metro Manila.</p>
          </div>
          <div>
            <p class="footer-heading">For Customers</p>
            <ul>
              <li><RouterLink to="/browse">Browse Workers</RouterLink></li>
              <li><RouterLink to="/post-job">Post a Job</RouterLink></li>
              <li><a href="/#how-it-works">How it Works</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-heading">For Workers</p>
            <ul>
              <li><a href="#" @click.prevent="auth.requestLogin('register')">Sign Up as Worker</a></li>
              <li><a href="#">Worker Premium</a></li>
              <li><a href="#">Earnings & Payouts</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-heading">Company</p>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2025 SerBisyoNow. All rights reserved. Metro Manila, Philippines.</p>
          <div class="footer-pay">
            <span>Secure payments via</span>
            <span class="pay-gcash">GCash</span>
            <span class="pay-maya">Maya</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { RouterView, RouterLink } from 'vue-router'
import AppNavbar from './components/AppNavbar.vue'
import AuthModal from './components/AuthModal.vue'
import { useAuth } from './stores/auth'

const auth = useAuth()
</script>

<style>
/* Global styles */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'DM Sans', 'Inter', system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
#app { min-height: 100vh; display: flex; flex-direction: column; }

/* Utility classes used by multiple components */
.card {
  background: #fff; border: 1.5px solid #f1f5f9; border-radius: 16px;
}
.card-hover {
  background: #fff; border: 1.5px solid #f1f5f9; border-radius: 16px;
  cursor: pointer; transition: all .18s; text-decoration: none; display: block;
}
.card-hover:hover { border-color: #0d9488; box-shadow: 0 4px 16px rgba(13,148,136,.1); }

.btn-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 10px 20px; border-radius: 10px; border: none;
  background: #0d9488; color: #fff; font-size: 14px; font-weight: 700;
  cursor: pointer; text-decoration: none; transition: background .15s, transform .1s;
}
.btn-primary:hover { background: #0f766e; }
.btn-primary:active { transform: scale(.98); }
.btn-primary:disabled { opacity: .6; cursor: not-allowed; }

.btn-secondary {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 10px 20px; border-radius: 10px;
  border: 1.5px solid #e2e8f0; background: #fff; color: #374151;
  font-size: 14px; font-weight: 600; cursor: pointer; text-decoration: none; transition: all .15s;
}
.btn-secondary:hover { border-color: #cbd5e1; background: #f8fafc; }

.btn-outline {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 10px 20px; border-radius: 10px;
  border: 1.5px solid #0d9488; background: #fff; color: #0d9488;
  font-size: 14px; font-weight: 700; cursor: pointer; text-decoration: none; transition: all .15s;
}
.btn-outline:hover { background: #f0fdfa; }

.input {
  display: block; width: 100%; height: 44px; padding: 0 14px;
  border: 1.5px solid #e2e8f0; border-radius: 10px;
  font-size: 14px; color: #0f172a; background: #fff; outline: none;
  transition: border-color .15s, box-shadow .15s;
}
.input:focus { border-color: #0d9488; box-shadow: 0 0 0 3px rgba(13,148,136,.12); }
textarea.input { height: auto; padding: 12px 14px; }

.label { font-size: 12px; font-weight: 600; color: #374151; text-transform: uppercase; letter-spacing: .04em; display: block; margin-bottom: 6px; }

.badge-teal  { display: inline-flex; align-items: center; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: #ccfbf1; color: #065f46; }
.badge-amber { display: inline-flex; align-items: center; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: #fef3c7; color: #92400e; }
.badge-green { display: inline-flex; align-items: center; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: #dcfce7; color: #14532d; }
.badge-blue  { display: inline-flex; align-items: center; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: #dbeafe; color: #1e40af; }
.badge-gray  { display: inline-flex; align-items: center; font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: #f1f5f9; color: #475569; }

.tag { font-size: 12px; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; padding: 3px 9px; border-radius: 6px; }

/* Footer */
.site-footer { background: #0f172a; color: #94a3b8; margin-top: auto; }
.footer-inner { max-width: 1200px; margin: 0 auto; padding: 3rem 1.5rem 1.5rem; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 2rem; margin-bottom: 2rem; }
@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 480px) { .footer-grid { grid-template-columns: 1fr; } }
.footer-brand p { font-size: 13px; line-height: 1.6; margin-top: 10px; }
.footer-logo { display: flex; align-items: center; gap: 8px; }
.logo-icon-sm {
  width: 28px; height: 28px; border-radius: 7px; background: #0d9488;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.footer-logo span { font-size: 16px; font-weight: 800; color: #fff; }
.footer-logo span span { color: #2dd4bf; }
.footer-heading { font-size: 13px; font-weight: 700; color: #fff; margin-bottom: 10px; }
.site-footer ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
.site-footer ul li a { font-size: 13px; color: #64748b; text-decoration: none; transition: color .15s; }
.site-footer ul li a:hover { color: #fff; }
.footer-bottom { border-top: 1px solid #1e293b; padding-top: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
.footer-bottom p { font-size: 12px; }
.footer-pay { display: flex; align-items: center; gap: 8px; font-size: 12px; }
.pay-gcash { font-weight: 700; color: #22d3ee; }
.pay-maya  { font-weight: 700; color: #4ade80; }

/* Page offset for fixed navbar */
.page { padding-top: 60px; min-height: 100vh; }
</style>
