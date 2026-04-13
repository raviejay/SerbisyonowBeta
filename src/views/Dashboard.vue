<template>
  <div class="page">
    <div class="dash-wrap">

      <!-- Loading -->
      <div v-if="auth.state.loading" class="dash-loading">
        <div class="spinner"></div>
        <p>Loading your dashboard…</p>
      </div>

      <!-- Not logged in -->
      <div v-else-if="!auth.state.user" class="dash-empty">
        <div class="empty-icon">🔒</div>
        <h2>Sign in required</h2>
        <p>Please sign in to access your dashboard.</p>
        <button class="btn-primary" @click="auth.requestLogin('login')">Sign In</button>
      </div>

      <template v-else>
        <!-- Sidebar + Main layout -->
        <div class="dash-layout">

          <!-- Sidebar -->
          <aside class="dash-sidebar">
            <div class="sidebar-profile">
              <div class="sidebar-avatar">
                <img v-if="auth.state.profile?.avatar_url" :src="auth.state.profile.avatar_url" alt="avatar" />
                <span v-else>{{ initials }}</span>
              </div>
              <div class="sidebar-name">{{ displayName }}</div>
              <div class="sidebar-role">
                <span :class="['role-pill', isWorker ? 'worker' : 'customer']">
                  {{ isWorker ? '🔧 Worker' : '🏠 Customer' }}
                </span>
              </div>
              <div class="sidebar-email">{{ auth.state.user.email }}</div>
            </div>

            <nav class="sidebar-nav">
              <button v-for="item in navItems" :key="item.id"
                :class="['sidebar-item', activeTab === item.id && 'active']"
                @click="activeTab = item.id">
                <span class="sidebar-icon" v-html="item.icon"></span>
                <span>{{ item.label }}</span>
                <span v-if="item.count" class="sidebar-badge">{{ item.count }}</span>
              </button>
            </nav>

            <div class="sidebar-footer">
              <button class="sidebar-signout" @click="handleSignOut">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
                Sign Out
              </button>
            </div>
          </aside>

          <!-- Main content -->
          <main class="dash-main">

            <!-- ── OVERVIEW ── -->
            <section v-show="activeTab === 'overview'">
              <div class="section-header">
                <div>
                  <h1>Welcome back, {{ firstName }}! 👋</h1>
                  <p>Here's what's happening with your account.</p>
                </div>
              </div>

              <!-- Stats row -->
              <div class="stats-grid" v-if="isWorker">
                <div class="stat-card">
                  <div class="stat-label">Total Earnings</div>
                  <div class="stat-val">₱0</div>
                  <div class="stat-sub">This month</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Active Jobs</div>
                  <div class="stat-val">0</div>
                  <div class="stat-sub">In progress</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Bids Sent</div>
                  <div class="stat-val">0</div>
                  <div class="stat-sub">Awaiting response</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Rating</div>
                  <div class="stat-val">—</div>
                  <div class="stat-sub">Complete a job</div>
                </div>
              </div>
              <div class="stats-grid" v-else>
                <div class="stat-card">
                  <div class="stat-label">Jobs Posted</div>
                  <div class="stat-val">{{ myJobs.length }}</div>
                  <div class="stat-sub">All time</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Open Jobs</div>
                  <div class="stat-val">{{ myJobs.filter(j => j.status === 'open').length }}</div>
                  <div class="stat-sub">Accepting bids</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Completed</div>
                  <div class="stat-val">{{ myJobs.filter(j => j.status === 'completed').length }}</div>
                  <div class="stat-sub">Finished jobs</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Workers Saved</div>
                  <div class="stat-val">0</div>
                  <div class="stat-sub">Favorites</div>
                </div>
              </div>

              <!-- Worker: complete profile notice -->
              <div v-if="isWorker" class="notice-card warn">
                <div class="notice-icon">⚠️</div>
                <div class="notice-body">
                  <div class="notice-title">Complete your worker profile</div>
                  <div class="notice-text">Add your trade, rates, and service area so customers can find and hire you.</div>
                </div>
                <button class="btn-primary" @click="activeTab = 'profile'" style="flex-shrink:0">
                  Complete Profile
                </button>
              </div>

              <!-- Quick actions -->
              <div class="quick-actions">
                <RouterLink v-if="!isWorker" to="/browse" class="qaction">
                  <div class="qaction-icon teal">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                  </div>
                  <div class="qaction-label">Find Workers</div>
                  <div class="qaction-sub">Browse by trade</div>
                </RouterLink>
                <RouterLink to="/post-job" class="qaction">
                  <div class="qaction-icon blue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                  </div>
                  <div class="qaction-label">Post a Job</div>
                  <div class="qaction-sub">Get bids fast</div>
                </RouterLink>
                <RouterLink v-if="isWorker" to="/browse" class="qaction">
                  <div class="qaction-icon purple">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>
                  </div>
                  <div class="qaction-label">Browse Jobs</div>
                  <div class="qaction-sub">Find work to bid</div>
                </RouterLink>
                <button class="qaction" @click="activeTab = 'profile'">
                  <div class="qaction-icon amber">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </div>
                  <div class="qaction-label">Edit Profile</div>
                  <div class="qaction-sub">Update your info</div>
                </button>
              </div>

              <!-- Recent jobs (customer) -->
              <div v-if="!isWorker && myJobs.length" class="section-block">
                <div class="block-header">
                  <h3>Recent Jobs</h3>
                  <button class="link-btn" @click="activeTab = 'jobs'">View All</button>
                </div>
                <div class="job-list">
                  <div v-for="job in myJobs.slice(0,3)" :key="job.id" class="job-item">
                    <div class="job-item-top">
                      <div class="job-item-title">{{ job.title }}</div>
                      <span :class="['status-pill', job.status]">{{ job.status }}</span>
                    </div>
                    <div class="job-item-meta">
                      <span>{{ job.location }}</span>
                      <span>{{ formatDate(job.created_at) }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <!-- ── MY JOBS (customer) ── -->
            <section v-show="activeTab === 'jobs' && !isWorker">
              <div class="section-header">
                <div>
                  <h1>My Job Posts</h1>
                  <p>Track all your posted jobs and incoming bids.</p>
                </div>
                <RouterLink to="/post-job" class="btn-primary">+ Post New Job</RouterLink>
              </div>

              <div v-if="jobsLoading" class="loading-row">
                <div class="spinner sm"></div> Loading jobs…
              </div>
              <div v-else-if="!myJobs.length" class="empty-state">
                <div class="empty-icon sm">📋</div>
                <h3>No jobs posted yet</h3>
                <p>Post your first job and start receiving bids from skilled workers near you.</p>
                <RouterLink to="/post-job" class="btn-primary">Post a Job — it's free</RouterLink>
              </div>
              <div v-else class="job-list full">
                <div v-for="job in myJobs" :key="job.id" class="job-card">
                  <div class="job-card-top">
                    <div>
                      <div class="job-card-title">{{ job.title }}</div>
                      <div class="job-card-trade">{{ job.service }}</div>
                    </div>
                    <span :class="['status-pill', job.status]">{{ job.status }}</span>
                  </div>
                  <p class="job-card-desc">{{ job.description }}</p>
                  <div class="job-card-footer">
                    <span class="job-meta">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {{ job.location }}
                    </span>
                    <span class="job-meta">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      {{ formatDate(job.created_at) }}
                    </span>
                    <span class="job-meta">
                      {{ job.budget_type === 'open' ? 'Open for bids' : `₱${job.budget_min}–₱${job.budget_max}` }}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <!-- ── WORKER JOBS ── -->
            <section v-show="activeTab === 'jobs' && isWorker">
              <div class="section-header">
                <div>
                  <h1>My Jobs</h1>
                  <p>Active jobs and bid history.</p>
                </div>
              </div>
              <div class="empty-state">
                <div class="empty-icon sm">🔧</div>
                <h3>No active jobs yet</h3>
                <p>Browse posted jobs and submit your first bid.</p>
                <RouterLink to="/post-job" class="btn-primary">Browse Job Posts</RouterLink>
              </div>
            </section>

            <!-- ── EARNINGS (worker only) ── -->
            <section v-show="activeTab === 'earnings'">
              <div class="section-header">
                <div><h1>Earnings</h1><p>Track your income and payouts.</p></div>
              </div>
              <div class="stats-grid">
                <div class="stat-card">
                  <div class="stat-label">Total Earned</div>
                  <div class="stat-val green">₱0</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Pending Payout</div>
                  <div class="stat-val">₱0</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">This Week</div>
                  <div class="stat-val">₱0</div>
                </div>
                <div class="stat-card">
                  <div class="stat-label">Jobs Completed</div>
                  <div class="stat-val">0</div>
                </div>
              </div>
              <div class="empty-state" style="margin-top:1.5rem">
                <p>No transactions yet. Complete your first job to see earnings here.</p>
              </div>
            </section>

            <!-- ── PROFILE ── -->
            <section v-show="activeTab === 'profile'">
              <div class="section-header">
                <div><h1>Profile Settings</h1><p>Manage your personal information.</p></div>
              </div>

              <!-- Basic info card -->
              <div class="form-card">
                <div class="form-card-title">
                  Basic Information
                  <button class="link-btn" @click="editMode = !editMode">
                    {{ editMode ? 'Cancel' : 'Edit' }}
                  </button>
                </div>

                <div v-if="!editMode" class="info-grid">
                  <div class="info-item">
                    <div class="info-label">Full Name</div>
                    <div class="info-val">{{ auth.state.profile?.full_name || '—' }}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Email</div>
                    <div class="info-val">{{ auth.state.user.email }}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Phone</div>
                    <div class="info-val">{{ auth.state.profile?.phone || 'Not set' }}</div>
                  </div>
                  <div class="info-item">
                    <div class="info-label">Member Since</div>
                    <div class="info-val">{{ joinDate }}</div>
                  </div>
                </div>

                <div v-else class="edit-form">
                  <div class="field-row">
                    <div class="field">
                      <label class="label">Full Name</label>
                      <input v-model="editForm.fullName" type="text" class="input" />
                    </div>
                    <div class="field">
                      <label class="label">Phone</label>
                      <input v-model="editForm.phone" type="tel" class="input" placeholder="+63 9XX XXX XXXX" />
                    </div>
                  </div>
                  <div v-if="saveError" class="form-error">{{ saveError }}</div>
                  <div v-if="saveSuccess" class="form-success">Profile updated!</div>
                  <button class="btn-primary" @click="saveProfile" :disabled="saving">
                    <div v-if="saving" class="spinner xs"></div>
                    {{ saving ? 'Saving…' : 'Save Changes' }}
                  </button>
                </div>
              </div>

              <!-- Worker profile card -->
              <div v-if="isWorker" class="form-card" style="margin-top:1rem">
                <div class="form-card-title">Worker Details</div>
                <div class="edit-form">
                  <div class="field-row">
                    <div class="field">
                      <label class="label">Trade / Profession</label>
                      <select v-model="workerForm.trade" class="input">
                        <option value="">Select trade…</option>
                        <option v-for="s in services" :key="s.id" :value="s.id">{{ s.label }}</option>
                      </select>
                    </div>
                    <div class="field">
                      <label class="label">Years of Experience</label>
                      <select v-model="workerForm.experience" class="input">
                        <option value="">Select…</option>
                        <option>1–2 years</option>
                        <option>3–5 years</option>
                        <option>6–10 years</option>
                        <option>10+ years</option>
                      </select>
                    </div>
                  </div>
                  <div class="field-row">
                    <div class="field">
                      <label class="label">Starting Rate (₱)</label>
                      <input v-model="workerForm.rate" type="number" class="input" placeholder="500" />
                    </div>
                    <div class="field">
                      <label class="label">Service Area</label>
                      <input v-model="workerForm.area" type="text" class="input" placeholder="e.g. Makati, BGC, Pasig" />
                    </div>
                  </div>
                  <div class="field">
                    <label class="label">About You</label>
                    <textarea v-model="workerForm.about" rows="4" class="input" style="height:auto;padding:12px 14px"
                      maxlength="500" placeholder="Describe your skills and experience…"></textarea>
                    <div style="text-align:right;font-size:12px;color:#94a3b8;margin-top:4px">{{ workerForm.about.length }}/500</div>
                  </div>
                  <label class="avail-toggle">
                    <input type="checkbox" v-model="workerForm.available" />
                    <span>I'm available for work right now</span>
                  </label>
                  <div v-if="workerSaveError" class="form-error">{{ workerSaveError }}</div>
                  <div v-if="workerSaveSuccess" class="form-success">Worker profile saved!</div>
                  <button class="btn-primary" @click="saveWorkerProfile" :disabled="savingWorker">
                    <div v-if="savingWorker" class="spinner xs"></div>
                    {{ savingWorker ? 'Saving…' : 'Save Worker Profile' }}
                  </button>
                </div>
              </div>
            </section>

          </main>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuth } from '../stores/auth'
import { supabase } from '../lib/supabase'
import { services } from '../data/mock'

const auth   = useAuth()
const router = useRouter()

const activeTab   = ref('overview')
const editMode    = ref(false)
const saving      = ref(false)
const saveError   = ref('')
const saveSuccess = ref(false)
const savingWorker     = ref(false)
const workerSaveError  = ref('')
const workerSaveSuccess = ref(false)
const jobsLoading = ref(false)
const myJobs      = ref([])

const isWorker = computed(() => auth.state.role === 'worker')

const displayName = computed(() =>
  auth.state.profile?.full_name || auth.state.user?.email?.split('@')[0] || 'User'
)
const firstName = computed(() => displayName.value.split(' ')[0])
const initials  = computed(() =>
  displayName.value.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
)
const joinDate = computed(() => {
  const d = auth.state.profile?.created_at || auth.state.user?.created_at
  return d ? new Date(d).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'
})

const navItems = computed(() => {
  const base = [
    { id: 'overview', label: 'Overview', icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>' },
    { id: 'jobs',     label: isWorker.value ? 'My Jobs' : 'Job Posts', icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>', count: myJobs.value.length || null },
  ]
  if (isWorker.value) base.push({ id: 'earnings', label: 'Earnings', icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>' })
  base.push({ id: 'profile', label: 'Profile Settings', icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' })
  return base
})

const editForm = reactive({ fullName: '', phone: '' })
const workerForm = reactive({ trade: '', experience: '', rate: '', area: '', about: '', available: true })

watch(() => auth.state.profile, p => {
  if (p) { editForm.fullName = p.full_name || ''; editForm.phone = p.phone || '' }
}, { immediate: true })

async function loadJobs() {
  if (!auth.state.user) return
  jobsLoading.value = true
  const { data } = await supabase
    .from('service_posts')
    .select('id,title,description,service,location,urgency,budget_type,budget_min,budget_max,status,created_at')
    .eq('customer_id', auth.state.user.id)
    .order('created_at', { ascending: false })
  myJobs.value = data || []
  jobsLoading.value = false
}

onMounted(() => {
  if (auth.state.user) loadJobs()
})

watch(() => auth.state.user, u => {
  if (u) loadJobs()
})

function formatDate(d) {
  return d ? new Date(d).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'
}

async function saveProfile() {
  saving.value = true; saveError.value = ''; saveSuccess.value = false
  const { error } = await auth.updateProfile({ full_name: editForm.fullName, phone: editForm.phone })
  saving.value = false
  if (error) { saveError.value = error.message; return }
  saveSuccess.value = true; editMode.value = false
  setTimeout(() => { saveSuccess.value = false }, 3000)
}

async function saveWorkerProfile() {
  if (!auth.state.user) return
  savingWorker.value = true; workerSaveError.value = ''; workerSaveSuccess.value = false
  const { error } = await supabase.from('profiles').upsert({
    id:         auth.state.user.id,
    trade:      workerForm.trade,
    experience: workerForm.experience,
    rate:       workerForm.rate ? Number(workerForm.rate) : null,
    area:       workerForm.area,
    about:      workerForm.about,
    available:  workerForm.available,
    updated_at: new Date().toISOString(),
  })
  savingWorker.value = false
  if (error) { workerSaveError.value = error.message; return }
  workerSaveSuccess.value = true
  setTimeout(() => { workerSaveSuccess.value = false }, 3000)
}

async function handleSignOut() {
  await auth.signOut()
  router.push('/')
}
</script>

<style scoped>
.dash-wrap { max-width: 1200px; margin: 0 auto; padding: 2rem 1.5rem; }
.dash-loading { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 5rem; color: #64748b; font-size: 14px; }
.dash-empty   { text-align: center; padding: 5rem 1rem; }
.dash-empty .empty-icon { font-size: 48px; margin-bottom: 1rem; }
.dash-empty h2 { font-size: 22px; font-weight: 700; margin-bottom: 8px; }
.dash-empty p  { color: #64748b; margin-bottom: 1.5rem; }

.dash-layout { display: grid; grid-template-columns: 240px 1fr; gap: 1.5rem; align-items: start; }
@media (max-width: 768px) { .dash-layout { grid-template-columns: 1fr; } }

/* Sidebar */
.dash-sidebar {
  background: #fff; border: 1.5px solid #f1f5f9; border-radius: 16px;
  overflow: hidden; position: sticky; top: 76px;
}
.sidebar-profile { padding: 1.5rem; text-align: center; border-bottom: 1px solid #f1f5f9; }
.sidebar-avatar {
  width: 64px; height: 64px; border-radius: 50%; overflow: hidden;
  background: #ccfbf1; display: flex; align-items: center; justify-content: center;
  font-size: 22px; font-weight: 700; color: #0f766e; margin: 0 auto 10px;
}
.sidebar-avatar img { width: 100%; height: 100%; object-fit: cover; }
.sidebar-name  { font-size: 15px; font-weight: 700; color: #0f172a; }
.sidebar-email { font-size: 12px; color: #94a3b8; margin-top: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.role-pill { display: inline-block; font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; margin: 6px 0 4px; }
.role-pill.worker   { background: #dbeafe; color: #1e40af; }
.role-pill.customer { background: #ccfbf1; color: #065f46; }

.sidebar-nav { padding: .5rem; }
.sidebar-item {
  display: flex; align-items: center; gap: 10px; width: 100%;
  padding: 10px 12px; border-radius: 10px; border: none;
  background: none; color: #475569; font-size: 14px; font-weight: 500;
  cursor: pointer; text-align: left; transition: all .12s;
}
.sidebar-item:hover  { background: #f8fafc; color: #0f172a; }
.sidebar-item.active { background: #f0fdfa; color: #0d9488; font-weight: 700; }
.sidebar-icon { display: flex; flex-shrink: 0; }
.sidebar-badge { margin-left: auto; background: #0d9488; color: #fff; font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 20px; }

.sidebar-footer { padding: .75rem; border-top: 1px solid #f1f5f9; }
.sidebar-signout {
  display: flex; align-items: center; gap: 8px; width: 100%;
  padding: 10px 12px; border-radius: 10px; border: none; background: none;
  color: #dc2626; font-size: 14px; font-weight: 500; cursor: pointer; transition: background .12s;
}
.sidebar-signout:hover { background: #fef2f2; }

/* Main */
.dash-main { display: flex; flex-direction: column; gap: 0; }
.section-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.section-header h1 { font-size: 22px; font-weight: 800; color: #0f172a; }
.section-header p  { font-size: 14px; color: #64748b; margin-top: 2px; }

/* Stats */
.stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-bottom: 1.25rem; }
@media (max-width: 640px) { .stats-grid { grid-template-columns: repeat(2,1fr); } }
.stat-card { background: #fff; border: 1.5px solid #f1f5f9; border-radius: 12px; padding: 1rem; }
.stat-label { font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: .04em; }
.stat-val   { font-size: 26px; font-weight: 800; color: #0f172a; margin: 4px 0 2px; }
.stat-val.green { color: #10b981; }
.stat-sub   { font-size: 12px; color: #94a3b8; }

/* Notice */
.notice-card { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; border-radius: 12px; margin-bottom: 1.25rem; flex-wrap: wrap; }
.notice-card.warn { background: #fffbeb; border: 1px solid #fde68a; }
.notice-icon { font-size: 24px; flex-shrink: 0; }
.notice-body { flex: 1; min-width: 0; }
.notice-title { font-size: 14px; font-weight: 700; color: #92400e; }
.notice-text  { font-size: 13px; color: #b45309; margin-top: 2px; }

/* Quick actions */
.quick-actions { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-bottom: 1.5rem; }
@media (max-width: 640px) { .quick-actions { grid-template-columns: repeat(2,1fr); } }
.qaction {
  display: flex; flex-direction: column; align-items: flex-start; gap: 6px;
  padding: 1rem; background: #fff; border: 1.5px solid #f1f5f9; border-radius: 12px;
  cursor: pointer; text-decoration: none; transition: all .15s; border: none;
  border: 1.5px solid #f1f5f9;
}
.qaction:hover { border-color: #0d9488; box-shadow: 0 2px 12px rgba(13,148,136,.08); }
.qaction-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.qaction-icon.teal   { background: #ccfbf1; color: #0d9488; }
.qaction-icon.blue   { background: #dbeafe; color: #2563eb; }
.qaction-icon.purple { background: #ede9fe; color: #7c3aed; }
.qaction-icon.amber  { background: #fef3c7; color: #d97706; }
.qaction-label { font-size: 13px; font-weight: 700; color: #0f172a; }
.qaction-sub   { font-size: 12px; color: #94a3b8; }

/* Section block */
.section-block { background: #fff; border: 1.5px solid #f1f5f9; border-radius: 12px; overflow: hidden; }
.block-header  { display: flex; justify-content: space-between; align-items: center; padding: .875rem 1.25rem; border-bottom: 1px solid #f8fafc; }
.block-header h3 { font-size: 15px; font-weight: 700; color: #0f172a; }
.link-btn { background: none; border: none; color: #0d9488; font-size: 13px; font-weight: 600; cursor: pointer; }
.link-btn:hover { text-decoration: underline; }

/* Job list */
.job-list { }
.job-item { padding: .875rem 1.25rem; border-bottom: 1px solid #f8fafc; }
.job-item:last-child { border-bottom: none; }
.job-item-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 4px; }
.job-item-title { font-size: 14px; font-weight: 600; color: #0f172a; }
.job-item-meta { display: flex; justify-content: space-between; font-size: 12px; color: #94a3b8; }

.job-list.full { display: flex; flex-direction: column; gap: 10px; }
.job-card { background: #fff; border: 1.5px solid #f1f5f9; border-radius: 12px; padding: 1rem 1.25rem; }
.job-card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px; }
.job-card-title { font-size: 15px; font-weight: 700; color: #0f172a; }
.job-card-trade { font-size: 12px; color: #64748b; margin-top: 2px; }
.job-card-desc  { font-size: 13px; color: #475569; line-height: 1.5; margin-bottom: 10px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.job-card-footer { display: flex; flex-wrap: wrap; gap: 12px; }
.job-meta { display: flex; align-items: center; gap: 4px; font-size: 12px; color: #94a3b8; }

/* Status pills */
.status-pill { font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 20px; flex-shrink: 0; }
.status-pill.open      { background: #ccfbf1; color: #065f46; }
.status-pill.closed    { background: #f1f5f9; color: #475569; }
.status-pill.completed { background: #dcfce7; color: #14532d; }

/* Empty state */
.empty-state { text-align: center; padding: 3rem 1rem; }
.empty-state .empty-icon { font-size: 48px; margin-bottom: .75rem; }
.empty-state .empty-icon.sm { font-size: 36px; }
.empty-state h3 { font-size: 17px; font-weight: 700; margin-bottom: 6px; color: #0f172a; }
.empty-state p  { font-size: 14px; color: #64748b; margin-bottom: 1.25rem; }

/* Loading */
.loading-row { display: flex; align-items: center; gap: 8px; color: #64748b; font-size: 14px; padding: 1.5rem 0; }

/* Form card */
.form-card { background: #fff; border: 1.5px solid #f1f5f9; border-radius: 16px; padding: 1.5rem; }
.form-card-title { font-size: 16px; font-weight: 700; color: #0f172a; margin-bottom: 1.25rem; display: flex; justify-content: space-between; align-items: center; }
.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
@media (max-width: 480px) { .info-grid { grid-template-columns: 1fr; } }
.info-item { background: #f8fafc; border-radius: 10px; padding: .875rem 1rem; }
.info-label { font-size: 11px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: .04em; margin-bottom: 4px; }
.info-val   { font-size: 14px; font-weight: 500; color: #0f172a; }

.edit-form { display: flex; flex-direction: column; gap: 1rem; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 480px) { .field-row { grid-template-columns: 1fr; } }

.avail-toggle { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #374151; cursor: pointer; }
.avail-toggle input { width: 16px; height: 16px; accent-color: #0d9488; cursor: pointer; }

.form-error   { font-size: 13px; color: #dc2626; padding: 8px 12px; background: #fef2f2; border-radius: 8px; }
.form-success { font-size: 13px; color: #16a34a; padding: 8px 12px; background: #f0fdf4; border-radius: 8px; }

/* Spinners */
.spinner { width: 28px; height: 28px; border: 3px solid #e2e8f0; border-top-color: #0d9488; border-radius: 50%; animation: spin .7s linear infinite; }
.spinner.sm { width: 16px; height: 16px; border-width: 2px; }
.spinner.xs { width: 14px; height: 14px; border-width: 2px; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
