<template>
  <div>
    <!-- Hero -->
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-left">
          <div class="hero-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Now serving Metro Manila
          </div>
          <h1 class="hero-title">
            Find trusted home <br class="hidden-sm">workers,<br>
            <span class="accent">fast and easy.</span>
          </h1>
          <p class="hero-sub">
            Connect with verified plumbers, electricians, carpenters, and more.
            Get your home projects done right — no hassle, trusted results.
          </p>
          <!-- Search bar -->
          <div class="hero-search">
            <div class="hero-search-input">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input v-model="searchQ" type="text" placeholder="What service do you need?" @keyup.enter="goSearch" />
            </div>
            <button class="hero-search-btn" @click="goSearch">Search</button>
          </div>
          <div class="hero-actions">
            <RouterLink to="/post-job" class="btn-primary">Post a Job — it's free</RouterLink>
            <RouterLink to="/browse" class="btn-outline">Browse Workers</RouterLink>
          </div>
          <div class="hero-trust">
            <div class="trust-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Verified Workers
            </div>
            <div class="trust-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              5,000+ Reviews
            </div>
            <div class="trust-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              GCash Escrow Pay
            </div>
          </div>
        </div>
        <div class="hero-right">
          <!-- Sample worker card -->
          <div class="hero-card">
            <div class="hc-top">
              <img src="https://i.pravatar.cc/80?img=12" class="hc-avatar" alt="Worker" />
              <div class="hc-info">
                <div class="hc-name">Juan dela Cruz
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#0d9488"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div class="hc-trade">Master Electrician · 8 yrs exp</div>
                <div class="hc-stars">★★★★★ <span>4.9</span> <span class="dim">(127)</span></div>
              </div>
            </div>
            <div class="hc-tags">
              <span>Electrical Wiring</span><span>Panel Upgrade</span><span>Lighting</span>
            </div>
            <div class="hc-stats">
              <div><strong>450+</strong><span>Jobs</span></div>
              <div><strong>98%</strong><span>On Time</span></div>
              <div><strong>₱500</strong><span>/ hour</span></div>
            </div>
          </div>
          <div class="hc-badge1">
            <div class="hcb-icon">✓</div>
            <div><div class="hcb-title">TESDA Certified</div><div class="hcb-sub">Verified Tradesperson</div></div>
          </div>
          <div class="hc-badge2">
            <div class="hcb-icon loc">📍</div>
            <div><div class="hcb-title">1.2 km away</div><div class="hcb-sub avail">Available today</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats-band">
      <div class="stats-inner">
        <div v-for="s in stats" :key="s.label" class="stat-item">
          <div class="stat-val">{{ s.value }}</div>
          <div class="stat-lbl">{{ s.label }}</div>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="services-section">
      <div class="section-inner">
        <div class="section-title-block">
          <p class="eyebrow">Browse by Trade</p>
          <h2>What do you need?</h2>
          <p class="subtitle">From plumbing to painting — find trusted professionals for any home job.</p>
        </div>
        <div class="services-grid">
          <RouterLink v-for="svc in services" :key="svc.id" :to="`/browse?trade=${svc.id}`" class="svc-tile">
            <div :class="['svc-icon', svc.color]">{{ svc.icon }}</div>
            <span class="svc-label">{{ svc.label }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section id="how-it-works" class="how-section">
      <div class="section-inner">
        <div class="section-title-block">
          <p class="eyebrow">Simple Process</p>
          <h2>How SerBisyoNow works</h2>
        </div>
        <div class="how-grid">
          <div class="how-card">
            <div class="how-badge teal">Path A · Post &amp; Bid</div>
            <div class="how-steps">
              <div v-for="(step,i) in pathA" :key="i" class="how-step">
                <div class="step-num">{{ i+1 }}</div>
                <div>
                  <div class="step-title">{{ step.title }}</div>
                  <div class="step-desc">{{ step.desc }}</div>
                </div>
              </div>
            </div>
            <RouterLink to="/post-job" class="btn-primary" style="margin-top:1.5rem">Post a Job Now</RouterLink>
          </div>
          <div class="how-card">
            <div class="how-badge green">Path B · Browse &amp; Hire</div>
            <div class="how-steps">
              <div v-for="(step,i) in pathB" :key="i" class="how-step">
                <div class="step-num green">{{ i+1 }}</div>
                <div>
                  <div class="step-title">{{ step.title }}</div>
                  <div class="step-desc">{{ step.desc }}</div>
                </div>
              </div>
            </div>
            <RouterLink to="/browse" class="btn-outline green-outline" style="margin-top:1.5rem">Browse Workers</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured workers -->
    <section class="featured-section">
      <div class="section-inner">
        <div class="featured-header">
          <div>
            <p class="eyebrow">Top Picks</p>
            <h2>Top-rated workers near you</h2>
          </div>
          <RouterLink to="/browse" class="btn-outline hidden-sm">View All</RouterLink>
        </div>
        <div class="featured-grid">
          <WorkerCard v-for="w in topWorkers" :key="w.id" :worker="w" />
        </div>
        <div class="text-center mt-6 sm-only">
          <RouterLink to="/browse" class="btn-outline">View All Workers</RouterLink>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials">
      <div class="section-inner">
        <div class="section-title-block">
          <p class="eyebrow light">Customer Stories</p>
          <h2 style="color:#fff">What our customers say</h2>
        </div>
        <div class="testi-grid">
          <div v-for="t in testimonials" :key="t.name" class="testi-card">
            <div class="testi-stars">★★★★★</div>
            <p class="testi-text">"{{ t.text }}"</p>
            <div class="testi-author">
              <img :src="t.avatar" class="testi-avatar" />
              <div>
                <div class="testi-name">{{ t.name }}</div>
                <div class="testi-meta">{{ t.location }} · {{ t.service }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="cta-inner">
        <p class="eyebrow">Get Started Today</p>
        <h2>Ready to get things fixed?</h2>
        <p class="cta-sub">Join thousands of homeowners who trust SerBisyoNow for reliable home services.</p>
        <div class="cta-actions">
          <RouterLink to="/post-job" class="btn-primary cta-btn">Post a Job — it's free</RouterLink>
          <RouterLink to="/browse" class="btn-outline cta-btn">Browse Workers</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { workers, services, testimonials, stats } from '../data/mock'
import WorkerCard from '../components/WorkerCard.vue'

const router  = useRouter()
const searchQ = ref('')

const topWorkers = computed(() => workers.filter(w => w.topRated || w.rating >= 4.8).slice(0,3))

function goSearch() {
  if (searchQ.value.trim()) router.push(`/browse?q=${encodeURIComponent(searchQ.value.trim())}`)
  else router.push('/browse')
}

const pathA = [
  { title: 'Post your job',  desc: 'Describe the work, upload photos, set your budget.' },
  { title: 'Receive bids',   desc: 'Workers in your area send quotes within minutes.' },
  { title: 'Pick the best',  desc: 'Compare bids, check profiles and reviews.' },
  { title: 'Pay via GCash',  desc: 'Secure escrow — released only after job is done.' },
]
const pathB = [
  { title: 'Browse by trade', desc: 'Search plumbers, electricians, and more near you.' },
  { title: 'View profiles',   desc: 'Check ratings, portfolios, and verified credentials.' },
  { title: 'Book directly',   desc: 'Message the worker, set date and time.' },
  { title: 'Pay & review',    desc: 'Pay securely, confirm, and leave a review.' },
]
</script>

<style scoped>
/* Hero */
.hero { background:#fff;padding:5rem 1.5rem 4rem;overflow:hidden; }
.hero-inner { max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center; }
@media(max-width:900px){.hero-inner{grid-template-columns:1fr;}.hero-right{display:none;}}
.hero-badge { display:inline-flex;align-items:center;gap:6px;background:#f0fdfa;color:#0d9488;font-size:12px;font-weight:700;padding:5px 12px;border-radius:20px;border:1px solid #99f6e4;margin-bottom:1.25rem; }
.hero-title { font-size:clamp(2rem,4vw,3.25rem);font-weight:900;color:#0f172a;line-height:1.1;margin-bottom:1rem;letter-spacing:-.02em; }
.accent { color:#0d9488; }
.hidden-sm { display:none; }
.hero-sub { font-size:16px;color:#64748b;line-height:1.7;margin-bottom:1.5rem;max-width:480px; }

.hero-search { display:flex;gap:8px;margin-bottom:1.25rem;max-width:500px; }
.hero-search-input { flex:1;display:flex;align-items:center;gap:8px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;padding:0 14px; }
.hero-search-input:focus-within{border-color:#0d9488;background:#fff;}
.hero-search-input input { flex:1;border:none;background:none;outline:none;font-size:14px;color:#0f172a;height:44px; }
.hero-search-input input::placeholder{color:#94a3b8;}
.hero-search-btn { height:44px;padding:0 20px;border-radius:10px;background:#0d9488;color:#fff;border:none;font-size:14px;font-weight:700;cursor:pointer;white-space:nowrap;transition:background .15s; }
.hero-search-btn:hover{background:#0f766e;}

.hero-actions { display:flex;gap:12px;flex-wrap:wrap;margin-bottom:1.5rem; }
.hero-trust { display:flex;flex-wrap:wrap;gap:1.25rem; }
.trust-item { display:flex;align-items:center;gap:6px;font-size:13px;color:#64748b; }

/* Hero card */
.hero-right { position:relative;display:flex;align-items:center;justify-content:center; }
.hero-card { background:#fff;border:1.5px solid #f1f5f9;border-radius:18px;padding:1.25rem;box-shadow:0 8px 32px rgba(0,0,0,.08);width:100%;max-width:320px;position:relative;z-index:2; }
.hc-top { display:flex;gap:12px;margin-bottom:12px; }
.hc-avatar { width:56px;height:56px;border-radius:12px;object-fit:cover; }
.hc-info { flex:1; }
.hc-name { font-size:14px;font-weight:700;color:#0f172a;display:flex;align-items:center;gap:4px; }
.hc-trade { font-size:12px;color:#64748b;margin-top:2px; }
.hc-stars { font-size:12px;color:#f59e0b;margin-top:4px; }
.hc-stars span { color:#0f172a;font-weight:700; }
.hc-stars .dim { color:#94a3b8;font-weight:400; }
.hc-tags { display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px; }
.hc-tags span { font-size:11px;background:#f8fafc;border:1px solid #e2e8f0;padding:3px 8px;border-radius:5px;color:#475569; }
.hc-stats { display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;border-top:1px solid #f1f5f9;padding-top:10px; }
.hc-stats strong { font-size:16px;font-weight:800;color:#0f172a;display:block; }
.hc-stats span   { font-size:11px;color:#94a3b8; }
.hc-badge1,.hc-badge2 { position:absolute;background:#fff;border-radius:12px;box-shadow:0 4px 16px rgba(0,0,0,.1);padding:8px 12px;display:flex;align-items:center;gap:8px;z-index:3; }
.hc-badge1 { top:-20px;right:-20px; }
.hc-badge2 { bottom:10px;left:-24px; }
.hcb-icon { width:28px;height:28px;border-radius:8px;background:#f0fdfa;color:#0d9488;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0; }
.hcb-icon.loc { font-size:14px; }
.hcb-title { font-size:12px;font-weight:700;color:#0f172a; }
.hcb-sub   { font-size:11px;color:#64748b; }
.hcb-sub.avail { color:#10b981; }

/* Stats */
.stats-band { background:#f8fafc;border-top:1px solid #f1f5f9;border-bottom:1px solid #f1f5f9;padding:2rem 1.5rem; }
.stats-inner { max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;text-align:center; }
@media(max-width:600px){.stats-inner{grid-template-columns:repeat(2,1fr);}}
.stat-val { font-size:2rem;font-weight:900;color:#0f172a; }
.stat-lbl { font-size:13px;color:#64748b;margin-top:4px; }

/* Shared section */
.section-inner { max-width:1200px;margin:0 auto;padding:4rem 1.5rem; }
.section-title-block { text-align:center;margin-bottom:2.5rem; }
.eyebrow { font-size:12px;font-weight:700;color:#0d9488;text-transform:uppercase;letter-spacing:.08em;margin-bottom:.5rem; }
.eyebrow.light { color:#2dd4bf; }
.section-title-block h2 { font-size:2rem;font-weight:800;color:#0f172a; }
.subtitle { font-size:14px;color:#64748b;margin-top:.5rem; }

/* Services */
.services-section { background:#fff; }
.services-grid { display:grid;grid-template-columns:repeat(8,1fr);gap:12px; }
@media(max-width:900px){.services-grid{grid-template-columns:repeat(4,1fr);}}
@media(max-width:480px){.services-grid{grid-template-columns:repeat(2,1fr);}}
.svc-tile { display:flex;flex-direction:column;align-items:center;gap:8px;padding:1rem .75rem;border-radius:14px;text-decoration:none;transition:all .15s;border:1.5px solid transparent; }
.svc-tile:hover { background:#f0fdfa;border-color:#99f6e4; }
.svc-icon { width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;transition:transform .15s; }
.svc-tile:hover .svc-icon { transform:scale(1.1); }
.svc-label { font-size:12px;font-weight:600;color:#374151;text-align:center; }

/* How it works */
.how-section { background:#f8fafc;border-top:1px solid #f1f5f9;border-bottom:1px solid #f1f5f9; }
.how-grid { display:grid;grid-template-columns:1fr 1fr;gap:1.5rem; }
@media(max-width:640px){.how-grid{grid-template-columns:1fr;}}
.how-card { background:#fff;border:1.5px solid #f1f5f9;border-radius:16px;padding:1.75rem; }
.how-badge { display:inline-flex;font-size:12px;font-weight:700;padding:4px 12px;border-radius:20px;margin-bottom:1.25rem; }
.how-badge.teal  { background:#f0fdfa;color:#0d9488;border:1px solid #99f6e4; }
.how-badge.green { background:#f0fdf4;color:#16a34a;border:1px solid #86efac; }
.how-steps { display:flex;flex-direction:column;gap:16px; }
.how-step { display:flex;gap:14px;align-items:flex-start; }
.step-num { width:28px;height:28px;border-radius:8px;background:#0d9488;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px; }
.step-num.green { background:#16a34a; }
.step-title { font-size:14px;font-weight:700;color:#0f172a; }
.step-desc  { font-size:13px;color:#64748b;margin-top:2px; }
.btn-outline.green-outline { border-color:#16a34a;color:#16a34a; }
.btn-outline.green-outline:hover { background:#f0fdf4; }

/* Featured */
.featured-section { background:#fff; }
.featured-header { display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:1.5rem;flex-wrap:wrap;gap:12px; }
.featured-header h2 { font-size:1.75rem;font-weight:800;color:#0f172a; }
.featured-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px; }
.hidden-sm { display:none; }
@media(min-width:640px){.hidden-sm{display:inline-flex;}.sm-only{display:none;}}
.mt-6{margin-top:1.5rem;}.text-center{text-align:center;}

/* Testimonials */
.testimonials { background:#0f172a;padding:0; }
.testi-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:1rem; }
@media(max-width:768px){.testi-grid{grid-template-columns:1fr;}}
.testi-card { background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:1.5rem;transition:background .15s; }
.testi-card:hover{background:rgba(255,255,255,.08);}
.testi-stars { color:#f59e0b;font-size:14px;margin-bottom:.875rem; }
.testi-text  { font-size:14px;color:rgba(255,255,255,.8);line-height:1.7;margin-bottom:1.25rem; }
.testi-author { display:flex;align-items:center;gap:10px; }
.testi-avatar { width:36px;height:36px;border-radius:50%;object-fit:cover; }
.testi-name { font-size:13px;font-weight:700;color:#fff; }
.testi-meta { font-size:12px;color:rgba(255,255,255,.4); }

/* CTA */
.cta-section { background:#fff;padding:0; }
.cta-inner { max-width:600px;margin:0 auto;padding:5rem 1.5rem;text-align:center; }
.cta-inner h2 { font-size:2rem;font-weight:900;color:#0f172a;margin-bottom:.75rem; }
.cta-sub { font-size:15px;color:#64748b;margin-bottom:2rem; }
.cta-actions { display:flex;gap:12px;justify-content:center;flex-wrap:wrap; }
.cta-btn { padding:12px 28px;font-size:15px; }
</style>
