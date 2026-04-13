<template>
  <div class="page">
    <div v-if="loading" class="wp-loading">
      <div class="spinner"></div>
    </div>
    <div v-else-if="!worker" class="wp-empty">
      <p>👤</p><h2>Worker not found</h2>
      <RouterLink to="/browse" class="btn-primary">Browse Workers</RouterLink>
    </div>

    <template v-else>
      <!-- Hero -->
      <div class="wp-hero">
        <div class="wp-hero-inner">
          <div class="wp-avatar-wrap">
            <img :src="worker.avatar" :alt="worker.name" class="wp-avatar" />
            <span v-if="worker.available" class="wp-avail-dot"></span>
          </div>
          <div class="wp-hero-info">
            <div class="wp-name-row">
              <h1>{{ worker.name }}</h1>
              <svg v-if="worker.verified" width="20" height="20" viewBox="0 0 24 24" fill="#0d9488">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <p class="wp-trade">{{ worker.trade }} · {{ worker.experience }} exp.</p>
            <div class="wp-stars-row">
              <span v-for="i in 5" :key="i" class="star" :class="i <= Math.round(worker.rating) ? 'f' : ''">★</span>
              <span class="wp-rating">{{ worker.rating }}</span>
              <span class="wp-reviews">({{ worker.reviews }} reviews)</span>
            </div>
            <div class="wp-badges">
              <span v-if="worker.topRated" class="badge amber">⭐ Top Rated</span>
              <span v-if="worker.tesda"    class="badge teal">✓ TESDA</span>
              <span v-if="worker.verified" class="badge green">✓ Verified</span>
              <span v-if="worker.available" class="badge avail">● Available Now</span>
            </div>
            <div class="wp-meta-row">
              <span>📍 {{ worker.distance }} · {{ worker.location }}</span>
              <span>📋 {{ worker.jobs }} jobs done</span>
              <span>⏰ Responds within 1hr</span>
            </div>
          </div>
          <!-- Desktop rate + CTA -->
          <div class="wp-cta-box">
            <div class="wp-rate">{{ worker.rate }}</div>
            <div class="wp-rate-lbl">{{ worker.rateLabel }}</div>
            <button class="btn-contact" @click="openContact">Contact Worker</button>
            <RouterLink to="/post-job" class="btn-secondary" style="width:100%;text-align:center">Post a Job</RouterLink>
          </div>
        </div>
      </div>

      <!-- Body -->
      <div class="wp-body">
        <div class="wp-main">

          <!-- About -->
          <div class="wp-section">
            <h2>About {{ worker.name.split(' ')[0] }}</h2>
            <p class="wp-about">{{ worker.about }}</p>
          </div>

          <!-- Skills -->
          <div class="wp-section">
            <h2>Skills & Specializations</h2>
            <div class="wp-tags">
              <span v-for="tag in worker.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>

          <!-- Stats -->
          <div class="wp-stats">
            <div class="wp-stat"><div class="wp-stat-val">{{ worker.jobs }}+</div><div class="wp-stat-lbl">Jobs Done</div></div>
            <div class="wp-stat"><div class="wp-stat-val">{{ worker.rating }}★</div><div class="wp-stat-lbl">Rating</div></div>
            <div class="wp-stat"><div class="wp-stat-val">{{ worker.onTime }}</div><div class="wp-stat-lbl">On Time</div></div>
            <div class="wp-stat"><div class="wp-stat-val">{{ worker.repeatRate }}</div><div class="wp-stat-lbl">Repeat Clients</div></div>
          </div>

          <!-- Reviews -->
          <div class="wp-section">
            <div class="wp-reviews-header">
              <h2>Client Reviews</h2>
              <div class="wp-overall-rating">
                <span class="wp-big-rating">{{ worker.rating }}</span>
                <div>
                  <div class="wp-stars-row sm">
                    <span v-for="i in 5" :key="i" class="star" :class="i <= Math.round(worker.rating) ? 'f' : ''">★</span>
                  </div>
                  <div style="font-size:12px;color:#64748b">{{ worker.reviews }} reviews</div>
                </div>
              </div>
            </div>
            <div class="wp-review-list">
              <div v-for="r in mockReviews" :key="r.name" class="wp-review">
                <div class="wp-review-avatar">{{ r.name[0] }}</div>
                <div class="wp-review-body">
                  <div class="wp-review-top">
                    <span class="wp-review-name">{{ r.name }}</span>
                    <span class="wp-review-date">{{ r.date }}</span>
                  </div>
                  <div class="wp-stars-row xs" style="margin:4px 0">
                    <span v-for="i in 5" :key="i" class="star" :class="i <= r.rating ? 'f' : ''">★</span>
                  </div>
                  <p class="wp-review-text">{{ r.text }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <aside class="wp-sidebar">
          <div class="wp-sidebar-card">
            <div class="wp-sidebar-rate">{{ worker.rate }}</div>
            <div class="wp-sidebar-rate-lbl">{{ worker.rateLabel }}</div>
            <button class="btn-contact" @click="openContact" style="margin-top:1rem">Contact Worker</button>
            <RouterLink to="/post-job" class="btn-secondary" style="width:100%;text-align:center;margin-top:8px">Post a Job Instead</RouterLink>
          </div>
          <div class="wp-sidebar-card" style="margin-top:12px">
            <div class="wp-detail-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>{{ worker.location }}</span>
            </div>
            <div class="wp-detail-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
              <span>{{ worker.experience }} experience</span>
            </div>
            <div class="wp-detail-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Usually replies within 1 hour</span>
            </div>
          </div>
          <div class="wp-secure-note">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Payments held in GCash escrow until job is confirmed complete.
          </div>
        </aside>
      </div>

      <!-- Mobile sticky CTA -->
      <div class="wp-mobile-cta">
        <div>
          <div class="wp-rate" style="font-size:18px">{{ worker.rate }}</div>
          <div style="font-size:11px;color:#64748b">{{ worker.rateLabel }}</div>
        </div>
        <button class="btn-contact" @click="openContact" style="flex:1">Contact Worker</button>
      </div>
    </template>

    <!-- Contact Modal -->
    <Teleport to="body">
      <Transition name="ov">
        <div v-if="showContact" class="contact-overlay" @click.self="showContact=false">
          <div class="contact-modal">
            <button class="contact-close" @click="showContact=false">×</button>

            <div v-if="!auth.state.user">
              <div style="text-align:center;padding:1rem 0">
                <div style="font-size:36px;margin-bottom:.75rem">🔒</div>
                <h3 style="font-size:18px;font-weight:700;margin-bottom:8px">Sign in to contact</h3>
                <p style="font-size:14px;color:#64748b;margin-bottom:1.25rem">Create a free account to message workers.</p>
                <button class="btn-contact" @click="auth.requestLogin('login');showContact=false" style="width:100%">Sign In or Register</button>
              </div>
            </div>

            <template v-else>
              <h3 class="contact-title">Message {{ worker?.name.split(' ')[0] }}</h3>
              <p class="contact-sub">Describe your job and the worker will reply shortly.</p>
              <textarea v-model="message" rows="5" class="field-input field-textarea"
                style="width:100%;margin:1rem 0"
                placeholder="Hi! I have a job I'd like to discuss with you…"></textarea>
              <div v-if="msgSent" class="msg-sent">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                Message sent! The worker will reply soon.
              </div>
              <button v-else class="btn-contact" @click="sendMsg" :disabled="!message.trim()" style="width:100%">
                Send Message
              </button>
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { workers } from '../data/mock'
import { useAuth } from '../stores/auth'

const route       = useRoute()
const auth        = useAuth()
const loading     = ref(true)
const showContact = ref(false)
const message     = ref('')
const msgSent     = ref(false)

const worker = computed(() => workers.find(w => w.id === route.params.id) || null)

onMounted(() => setTimeout(() => { loading.value = false }, 200))

function openContact() { showContact.value = true; msgSent.value = false; message.value = '' }
function sendMsg() {
  if (!message.value.trim()) return
  msgSent.value = true
  setTimeout(() => { showContact.value = false }, 2000)
}

const mockReviews = [
  { name: 'Maria Santos',  rating: 5, date: '2 weeks ago', text: 'Excellent work! Very professional and finished on time. Will hire again.' },
  { name: 'Jose Reyes',    rating: 5, date: '1 month ago', text: 'Very knowledgeable, explained everything clearly. Top-notch quality.' },
  { name: 'Ana Gonzales',  rating: 4, date: '2 months ago', text: 'Great worker, arrived on time and did a clean job. Highly recommend!' },
]
</script>

<style scoped>
.wp-loading { display:flex;justify-content:center;padding:5rem; }
.wp-empty   { text-align:center;padding:5rem 1rem; }
.wp-empty p { font-size:48px;margin-bottom:1rem; }
.wp-empty h2{ font-size:20px;font-weight:700;margin-bottom:1rem; }

/* Hero */
.wp-hero { background:#fff;border-bottom:1px solid #f1f5f9; }
.wp-hero-inner { max-width:1100px;margin:0 auto;padding:2rem 1.5rem;display:flex;gap:1.5rem;align-items:flex-start;flex-wrap:wrap; }
.wp-avatar-wrap { position:relative;flex-shrink:0; }
.wp-avatar { width:96px;height:96px;border-radius:18px;object-fit:cover;background:#f1f5f9; }
.wp-avail-dot { position:absolute;bottom:-2px;right:-2px;width:18px;height:18px;border-radius:50%;background:#10b981;border:3px solid #fff; }
.wp-hero-info { flex:1;min-width:0; }
.wp-name-row { display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px; }
.wp-name-row h1 { font-size:24px;font-weight:800;color:#0f172a; }
.wp-trade { font-size:14px;color:#64748b;margin-bottom:8px; }
.wp-stars-row { display:flex;align-items:center;gap:2px;margin-bottom:8px; }
.wp-stars-row.sm .star { font-size:13px; }
.wp-stars-row.xs .star { font-size:11px; }
.star   { font-size:15px;color:#d1d5db; }
.star.f { color:#f59e0b; }
.wp-rating  { font-size:14px;font-weight:700;color:#0f172a;margin-left:4px; }
.wp-reviews { font-size:12px;color:#94a3b8; }
.wp-badges  { display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px; }
.badge { font-size:11px;font-weight:600;padding:3px 10px;border-radius:20px; }
.badge.amber { background:#fef3c7;color:#92400e; }
.badge.teal  { background:#ccfbf1;color:#065f46; }
.badge.green { background:#dcfce7;color:#14532d; }
.badge.avail { background:#d1fae5;color:#065f46; }
.wp-meta-row { display:flex;flex-wrap:wrap;gap:12px;font-size:12px;color:#94a3b8; }

/* Desktop CTA box */
.wp-cta-box { width:200px;flex-shrink:0;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:1.25rem;text-align:center;display:flex;flex-direction:column;gap:8px; }
@media(max-width:640px){.wp-cta-box{display:none;}}
.wp-rate    { font-size:26px;font-weight:800;color:#0d9488; }
.wp-rate-lbl{ font-size:12px;color:#64748b; }

/* Body */
.wp-body { max-width:1100px;margin:0 auto;padding:2rem 1.5rem;display:grid;grid-template-columns:1fr 260px;gap:1.5rem;align-items:start; }
@media(max-width:768px){.wp-body{grid-template-columns:1fr;} .wp-sidebar{display:none;}}
.wp-main { display:flex;flex-direction:column;gap:1.5rem; }
.wp-section { background:#fff;border:1.5px solid #f1f5f9;border-radius:14px;padding:1.25rem 1.5rem; }
.wp-section h2 { font-size:16px;font-weight:700;color:#0f172a;margin-bottom:.875rem; }
.wp-about { font-size:14px;color:#475569;line-height:1.7; }
.wp-tags  { display:flex;flex-wrap:wrap;gap:8px; }
.tag { font-size:12px;color:#475569;background:#f8fafc;border:1px solid #e2e8f0;padding:4px 10px;border-radius:6px; }
.wp-stats { display:grid;grid-template-columns:repeat(4,1fr);gap:10px; }
@media(max-width:480px){.wp-stats{grid-template-columns:repeat(2,1fr);}}
.wp-stat { background:#fff;border:1.5px solid #f1f5f9;border-radius:12px;padding:1rem;text-align:center; }
.wp-stat-val { font-size:22px;font-weight:800;color:#0f172a; }
.wp-stat-lbl { font-size:11px;color:#94a3b8;margin-top:3px; }

.wp-reviews-header { display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem; }
.wp-overall-rating  { display:flex;align-items:center;gap:8px; }
.wp-big-rating { font-size:28px;font-weight:800;color:#0f172a; }
.wp-review-list { display:flex;flex-direction:column;gap:.875rem; }
.wp-review { display:flex;gap:12px; }
.wp-review-avatar { width:36px;height:36px;border-radius:50%;background:#ccfbf1;color:#0f766e;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0; }
.wp-review-body { flex:1; }
.wp-review-top { display:flex;justify-content:space-between;align-items:center; }
.wp-review-name { font-size:14px;font-weight:700;color:#0f172a; }
.wp-review-date { font-size:12px;color:#94a3b8; }
.wp-review-text { font-size:13px;color:#475569;line-height:1.6;margin-top:4px; }

/* Sidebar */
.wp-sidebar-card { background:#fff;border:1.5px solid #f1f5f9;border-radius:14px;padding:1.25rem; }
.wp-sidebar-rate { font-size:28px;font-weight:800;color:#0d9488;text-align:center; }
.wp-sidebar-rate-lbl { font-size:13px;color:#64748b;text-align:center; }
.wp-detail-row { display:flex;align-items:center;gap:8px;font-size:13px;color:#374151;padding:6px 0;border-bottom:1px solid #f8fafc; }
.wp-detail-row:last-child{border:none;}
.wp-secure-note { margin-top:10px;display:flex;align-items:flex-start;gap:6px;font-size:12px;color:#0f766e;background:#f0fdfa;border-radius:10px;padding:10px 12px; }

/* Buttons */
.btn-contact {
  display:flex;align-items:center;justify-content:center;
  width:100%;height:44px;border-radius:10px;border:none;
  background:#0d9488;color:#fff;font-size:14px;font-weight:700;
  cursor:pointer;transition:background .15s;
}
.btn-contact:hover:not(:disabled){background:#0f766e;}
.btn-contact:disabled{opacity:.6;cursor:not-allowed;}

/* Mobile CTA */
.wp-mobile-cta { display:none; }
@media(max-width:640px){
  .wp-mobile-cta {
    display:flex;align-items:center;gap:12px;
    position:fixed;bottom:0;inset-x:0;
    background:#fff;border-top:1px solid #f1f5f9;
    padding:12px 1rem calc(12px + env(safe-area-inset-bottom));z-index:80;
  }
}

/* Contact modal */
.contact-overlay { position:fixed;inset:0;z-index:999;background:rgba(15,23,42,.7);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:1rem; }
.ov-enter-active,.ov-leave-active{transition:opacity .2s;}
.ov-enter-from,.ov-leave-to{opacity:0;}
.contact-modal { background:#fff;border-radius:18px;padding:2rem;width:100%;max-width:440px;position:relative; }
.contact-close { position:absolute;top:1rem;right:1rem;width:30px;height:30px;border-radius:50%;background:#f1f5f9;border:none;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#64748b; }
.contact-title { font-size:20px;font-weight:800;color:#0f172a;margin-bottom:4px; }
.contact-sub   { font-size:14px;color:#64748b; }
.msg-sent { display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f0fdf4;border-radius:10px;font-size:13px;color:#16a34a; }

.field-input { width:100%;height:44px;padding:0 14px;border:1.5px solid #e2e8f0;border-radius:10px;font-size:14px;color:#0f172a;background:#fff;outline:none;transition:border-color .15s,box-shadow .15s; }
.field-input:focus{border-color:#0d9488;box-shadow:0 0 0 3px rgba(13,148,136,.12);}
.field-textarea{height:auto;padding:12px 14px;resize:none;}

.spinner{width:32px;height:32px;border:3px solid #e2e8f0;border-top-color:#0d9488;border-radius:50%;animation:spin .7s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
</style>
