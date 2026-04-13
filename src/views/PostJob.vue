<template>
  <div class="page">
    <div class="postjob-wrap">

      <!-- Feed: existing jobs -->
      <div v-if="!showForm" class="feed-section">
        <div class="feed-header">
          <div>
            <h1>Job Board</h1>
            <p>See what's being posted. Post your own job to get bids from nearby workers.</p>
          </div>
          <button class="btn-primary" @click="startPosting">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
            Post a Job
          </button>
        </div>

        <div v-if="feedLoading" class="feed-loading">
          <div class="spinner"></div>
        </div>
        <div v-else-if="feedError" class="feed-error">{{ feedError }}</div>
        <div v-else-if="!feedJobs.length" class="feed-empty">
          <p>No jobs posted yet. Be the first!</p>
        </div>
        <div v-else class="feed-grid">
          <div v-for="job in feedJobs" :key="job.id" class="feed-card">
            <div class="feed-card-top">
              <div class="feed-service-badge">{{ serviceLabel(job.service) }}</div>
              <span :class="['urgency-pill', job.urgency]">{{ urgencyLabel(job.urgency) }}</span>
            </div>
            <h3 class="feed-card-title">{{ job.title }}</h3>
            <p class="feed-card-desc">{{ job.description }}</p>
            <div class="feed-card-footer">
              <span class="feed-meta">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {{ job.location }}
              </span>
              <span class="feed-meta budget">
                {{ job.budget_type === 'open' ? 'Open for bids' : `₱${job.budget_min}–₱${job.budget_max}` }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Multi-step form -->
      <div v-else class="form-section">
        <!-- Back + Progress -->
        <div class="progress-bar-wrap">
          <button class="back-btn" @click="currentStep > 1 ? currentStep-- : showForm = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: `${(currentStep/totalSteps)*100}%` }"></div>
          </div>
          <span class="progress-label">{{ currentStep }}/{{ totalSteps }}</span>
        </div>

        <div class="step-heading">
          <h2>{{ stepTitles[currentStep-1] }}</h2>
          <p>{{ stepSubs[currentStep-1] }}</p>
        </div>

        <!-- Step 1: Service -->
        <div v-if="currentStep === 1" class="step-card">
          <div class="service-grid">
            <button v-for="svc in services" :key="svc.id"
              :class="['service-tile', form.service === svc.id && 'selected']"
              @click="form.service = svc.id">
              <span class="service-icon">{{ svc.icon }}</span>
              <span class="service-label">{{ svc.label }}</span>
            </button>
          </div>
        </div>

        <!-- Step 2: Description -->
        <div v-if="currentStep === 2" class="step-card">
          <div class="field">
            <label class="field-label">Job Title <span class="req">*</span></label>
            <input v-model="form.title" type="text" class="field-input"
              placeholder="e.g. Fix leaking pipe under kitchen sink" maxlength="100" />
            <div class="field-hint">{{ form.title.length }}/100</div>
          </div>
          <div class="field">
            <label class="field-label">Describe the job <span class="req">*</span></label>
            <textarea v-model="form.description" rows="5" class="field-input field-textarea"
              placeholder="Describe what needs to be done. The more detail you give, the better the bids you'll receive…" maxlength="1000"></textarea>
            <div class="field-hint">{{ form.description.length }}/1000</div>
          </div>
          <div class="field">
            <label class="field-label">Add photos <span class="optional-tag">Optional</span></label>
            <div class="photo-grid">
              <div v-for="(p,i) in form.photos" :key="i" class="photo-thumb">
                <img :src="p" />
                <button class="photo-remove" @click="form.photos.splice(i,1)">×</button>
              </div>
              <button v-if="form.photos.length < 5" class="photo-add" @click="addSamplePhoto">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                <span>Add photo</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Step 3: Location & Timing -->
        <div v-if="currentStep === 3" class="step-card">
          <div class="field">
            <label class="field-label">Job Location <span class="req">*</span></label>
            <div class="input-icon-wrap">
              <svg class="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <input v-model="form.location" type="text" class="field-input with-icon"
                placeholder="Enter address or barangay" />
            </div>
          </div>
          <div class="field">
            <label class="field-label">When do you need this done? <span class="req">*</span></label>
            <div class="urgency-grid">
              <button v-for="u in urgencies" :key="u.id"
                :class="['urgency-tile', form.urgency === u.id && 'selected']"
                @click="form.urgency = u.id">
                <span class="urgency-icon">{{ u.icon }}</span>
                <span>{{ u.label }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Step 4: Budget -->
        <div v-if="currentStep === 4" class="step-card">
          <div class="field">
            <label class="field-label">Budget Type</label>
            <div class="budget-types">
              <button :class="['budget-type', form.budgetType === 'fixed' && 'selected']"
                @click="form.budgetType = 'fixed'">
                <div class="budget-type-title">Fixed Budget</div>
                <div class="budget-type-sub">I have a specific budget in mind</div>
              </button>
              <button :class="['budget-type', form.budgetType === 'open' && 'selected']"
                @click="form.budgetType = 'open'">
                <div class="budget-type-title">Request Quotes</div>
                <div class="budget-type-sub">Let workers bid their best price</div>
              </button>
            </div>
          </div>
          <div v-if="form.budgetType === 'fixed'" class="field-row">
            <div class="field">
              <label class="field-label">Min (₱)</label>
              <input v-model="form.budgetMin" type="number" class="field-input" placeholder="500" min="0" />
            </div>
            <div class="field">
              <label class="field-label">Max (₱)</label>
              <input v-model="form.budgetMax" type="number" class="field-input" placeholder="2000" min="0" />
            </div>
          </div>
          <div v-else class="open-bids-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
            Workers will send their best price. You compare and choose.
          </div>
        </div>

        <!-- Step 5: Review & Submit -->
        <div v-if="currentStep === 5" class="step-card">

          <div v-if="submitted" class="submitted-state">
            <div class="submitted-icon">✓</div>
            <h3>Job Posted!</h3>
            <p>Your job is live. Workers near you will start bidding soon.</p>
            <div class="submitted-actions">
              <RouterLink to="/browse" class="btn-primary">Browse Workers</RouterLink>
              <button class="btn-secondary" @click="resetForm">Post Another Job</button>
            </div>
          </div>

          <template v-else>
            <div class="review-grid">
              <div class="review-row">
                <div class="review-label">Service</div>
                <div class="review-val">{{ selectedService?.icon }} {{ selectedService?.label }}</div>
              </div>
              <div class="review-row">
                <div class="review-label">Title</div>
                <div class="review-val">{{ form.title }}</div>
              </div>
              <div class="review-row">
                <div class="review-label">Description</div>
                <div class="review-val clamp">{{ form.description }}</div>
              </div>
              <div class="review-row">
                <div class="review-label">Location</div>
                <div class="review-val">{{ form.location }}</div>
              </div>
              <div class="review-row">
                <div class="review-label">Urgency</div>
                <div class="review-val">{{ urgencyLabel(form.urgency) }}</div>
              </div>
              <div class="review-row">
                <div class="review-label">Budget</div>
                <div class="review-val">
                  {{ form.budgetType === 'open' ? 'Open for bids' : `₱${form.budgetMin || '?'} – ₱${form.budgetMax || '?'}` }}
                </div>
              </div>
            </div>

            <div class="escrow-note">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Payment via GCash is held in escrow and only released after you confirm completion.
            </div>

            <div v-if="submitError" class="form-error">{{ submitError }}</div>

            <button class="btn-submit" @click="submitJob" :disabled="posting">
              <div v-if="posting" class="spinner xs"></div>
              {{ posting ? 'Posting…' : '🚀 Post Job Now' }}
            </button>
          </template>
        </div>

        <!-- Navigation buttons -->
        <div v-if="!submitted" class="step-nav">
          <button v-if="currentStep > 1" class="btn-secondary" @click="currentStep--">← Back</button>
          <button v-if="currentStep < totalSteps" class="btn-primary next-btn"
            @click="nextStep" :disabled="!canProceed">
            Continue →
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { supabase } from '../lib/supabase'
import { useAuth } from '../stores/auth'
import { services, urgencies } from '../data/mock'

const auth = useAuth()

// ── State ─────────────────────────────────────────────────────────────────────
const showForm    = ref(false)
const currentStep = ref(1)
const totalSteps  = 5
const submitted   = ref(false)
const posting     = ref(false)
const submitError = ref('')

const feedJobs    = ref([])
const feedLoading = ref(true)
const feedError   = ref('')

const samplePhotos = [
  'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=300&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&q=80',
]
let photoIdx = 0

const stepTitles = ['What type of service?','Describe the job','Location & timing','Set your budget','Review & post']
const stepSubs   = ['Choose the trade that best fits your need.','The more detail you give, the better your bids.','Tell workers where you are and when you need it done.','Set a budget or let workers compete with their best prices.','Make sure everything looks right before going live.']

const form = reactive({
  service: '', title: '', description: '', photos: [],
  location: '', urgency: '', budgetType: 'open', budgetMin: '', budgetMax: '',
})

// ── Load feed ─────────────────────────────────────────────────────────────────
onMounted(loadFeed)

async function loadFeed() {
  feedLoading.value = true; feedError.value = ''
  const { data, error } = await supabase
    .from('service_posts')
    .select('id,title,description,service,location,urgency,budget_type,budget_min,budget_max,status,created_at')
    .eq('status', 'open')
    .order('created_at', { ascending: false })
    .limit(20)
  feedLoading.value = false
  if (error) { feedError.value = error.message; return }
  feedJobs.value = data || []
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const selectedService = computed(() => services.find(s => s.id === form.service))

function serviceLabel(id)  { return services.find(s => s.id === id)?.label || id }
function urgencyLabel(id)  { return urgencies.find(u => u.id === id)?.label || id }

function addSamplePhoto() {
  if (form.photos.length < 5) { form.photos.push(samplePhotos[photoIdx % 2]); photoIdx++ }
}

const canProceed = computed(() => {
  if (currentStep.value === 1) return !!form.service
  if (currentStep.value === 2) return form.title.trim().length >= 3 && form.description.trim().length >= 10
  if (currentStep.value === 3) return !!form.location.trim() && !!form.urgency
  return true
})

function nextStep() {
  if (canProceed.value && currentStep.value < totalSteps) currentStep.value++
}

function startPosting() {
  if (!auth.state.user) { auth.requestLogin('login'); return }
  showForm.value = true
}

function resetForm() {
  Object.assign(form, { service: '', title: '', description: '', photos: [], location: '', urgency: '', budgetType: 'open', budgetMin: '', budgetMax: '' })
  currentStep.value = 1; submitted.value = false; showForm.value = false
  loadFeed()
}

// ── Submit ────────────────────────────────────────────────────────────────────
// Wait for auth to be ready (handles page refresh race condition)
function waitForAuth(maxMs = 5000) {
  if (!auth.state.loading) return Promise.resolve()
  return new Promise(resolve => {
    const start = Date.now()
    const check = () => {
      if (!auth.state.loading || Date.now() - start > maxMs) return resolve()
      setTimeout(check, 100)
    }
    check()
  })
}

async function submitJob() {
  submitError.value = ''; posting.value = true
  await waitForAuth()

  if (!auth.state.user) {
    posting.value = false
    auth.requestLogin('login')
    return
  }

  const { error } = await supabase.from('service_posts').insert({
    customer_id: auth.state.user.id,
    service:     form.service,
    title:       form.title.trim(),
    description: form.description.trim(),
    location:    form.location.trim(),
    urgency:     form.urgency,
    budget_type: form.budgetType,
    budget_min:  form.budgetType === 'fixed' && form.budgetMin ? Number(form.budgetMin) : null,
    budget_max:  form.budgetType === 'fixed' && form.budgetMax ? Number(form.budgetMax) : null,
    photos:      form.photos,
    status:      'open',
  })

  posting.value = false
  if (error) { submitError.value = error.message || 'Failed to post job. Please try again.'; return }
  submitted.value = true
}
</script>

<style scoped>
.postjob-wrap { max-width: 720px; margin: 0 auto; padding: 2rem 1.5rem; }

/* Feed */
.feed-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.feed-header h1 { font-size: 22px; font-weight: 800; color: #0f172a; }
.feed-header p  { font-size: 14px; color: #64748b; margin-top: 2px; }
.feed-loading { display: flex; justify-content: center; padding: 3rem; }
.feed-error { padding: 1rem; background: #fef2f2; border-radius: 10px; color: #dc2626; font-size: 14px; }
.feed-empty { padding: 2rem; text-align: center; color: #94a3b8; font-size: 14px; }
.feed-grid { display: grid; gap: 12px; }
.feed-card { background: #fff; border: 1.5px solid #f1f5f9; border-radius: 14px; padding: 1.1rem 1.25rem; }
.feed-card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.feed-service-badge { font-size: 12px; font-weight: 600; color: #0d9488; background: #f0fdfa; padding: 3px 10px; border-radius: 20px; }
.feed-card-title { font-size: 15px; font-weight: 700; color: #0f172a; margin-bottom: 5px; }
.feed-card-desc  { font-size: 13px; color: #64748b; line-height: 1.5; margin-bottom: 10px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.feed-card-footer { display: flex; justify-content: space-between; align-items: center; }
.feed-meta { display: flex; align-items: center; gap: 4px; font-size: 12px; color: #94a3b8; }
.feed-meta.budget { font-weight: 600; color: #0f172a; }
.urgency-pill { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 20px; }
.urgency-pill.asap  { background: #fee2e2; color: #991b1b; }
.urgency-pill.today { background: #fef3c7; color: #92400e; }
.urgency-pill.week  { background: #dcfce7; color: #14532d; }
.urgency-pill.flex  { background: #f1f5f9; color: #475569; }

/* Progress */
.progress-bar-wrap { display: flex; align-items: center; gap: 12px; margin-bottom: 1.75rem; }
.back-btn { width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid #e2e8f0; background: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748b; flex-shrink: 0; transition: all .15s; }
.back-btn:hover { border-color: #0d9488; color: #0d9488; }
.progress-track { flex: 1; height: 6px; background: #f1f5f9; border-radius: 3px; overflow: hidden; }
.progress-fill  { height: 100%; background: #0d9488; border-radius: 3px; transition: width .3s ease; }
.progress-label { font-size: 13px; font-weight: 600; color: #64748b; flex-shrink: 0; }

.step-heading { margin-bottom: 1.5rem; }
.step-heading h2 { font-size: 22px; font-weight: 800; color: #0f172a; }
.step-heading p  { font-size: 14px; color: #64748b; margin-top: 4px; }

.step-card { background: #fff; border: 1.5px solid #f1f5f9; border-radius: 16px; padding: 1.5rem; margin-bottom: 1.25rem; }

/* Service grid */
.service-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; }
@media (max-width: 480px) { .service-grid { grid-template-columns: repeat(2,1fr); } }
.service-tile {
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  padding: 1rem .75rem; border-radius: 12px;
  border: 1.5px solid #e2e8f0; background: #fff;
  cursor: pointer; transition: all .15s;
}
.service-tile:hover { border-color: #0d9488; background: #f0fdfa; }
.service-tile.selected { border-color: #0d9488; background: #f0fdfa; box-shadow: 0 0 0 3px rgba(13,148,136,.15); }
.service-icon  { font-size: 24px; }
.service-label { font-size: 12px; font-weight: 600; color: #374151; text-align: center; }

/* Fields */
.field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 1rem; }
.field:last-child { margin-bottom: 0; }
.field-label { font-size: 13px; font-weight: 700; color: #374151; }
.req { color: #dc2626; }
.optional-tag { font-size: 11px; font-weight: 400; color: #94a3b8; margin-left: 4px; }
.field-input {
  width: 100%; height: 44px; padding: 0 14px;
  border: 1.5px solid #e2e8f0; border-radius: 10px;
  font-size: 14px; color: #0f172a; background: #fff; outline: none;
  transition: border-color .15s, box-shadow .15s;
}
.field-input:focus { border-color: #0d9488; box-shadow: 0 0 0 3px rgba(13,148,136,.12); }
.field-textarea { height: auto; padding: 12px 14px; resize: none; }
.field-hint { font-size: 12px; color: #94a3b8; text-align: right; }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 480px) { .field-row { grid-template-columns: 1fr; } }

.input-icon-wrap { position: relative; }
.input-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #94a3b8; pointer-events: none; }
.field-input.with-icon { padding-left: 38px; }

/* Photos */
.photo-grid { display: flex; flex-wrap: wrap; gap: 10px; }
.photo-thumb { width: 80px; height: 80px; border-radius: 10px; overflow: hidden; position: relative; }
.photo-thumb img { width: 100%; height: 100%; object-fit: cover; }
.photo-remove { position: absolute; top: 4px; right: 4px; width: 20px; height: 20px; border-radius: 50%; background: rgba(0,0,0,.6); color: #fff; border: none; cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center; }
.photo-add {
  width: 80px; height: 80px; border-radius: 10px;
  border: 1.5px dashed #cbd5e1; background: #f8fafc;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  cursor: pointer; color: #94a3b8; transition: all .15s;
}
.photo-add span { font-size: 11px; }
.photo-add:hover { border-color: #0d9488; color: #0d9488; background: #f0fdfa; }

/* Urgency */
.urgency-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; }
@media (max-width: 480px) { .urgency-grid { grid-template-columns: repeat(2,1fr); } }
.urgency-tile {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: .875rem .5rem; border-radius: 12px;
  border: 1.5px solid #e2e8f0; background: #fff; cursor: pointer; transition: all .15s;
}
.urgency-tile:hover { border-color: #0d9488; }
.urgency-tile.selected { border-color: #0d9488; background: #f0fdfa; box-shadow: 0 0 0 3px rgba(13,148,136,.15); }
.urgency-icon { font-size: 20px; }
.urgency-tile span:last-child { font-size: 12px; font-weight: 600; color: #374151; }

/* Budget */
.budget-types { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 1rem; }
.budget-type {
  padding: 1rem; border-radius: 12px; border: 1.5px solid #e2e8f0;
  background: #fff; cursor: pointer; text-align: left; transition: all .15s;
}
.budget-type:hover { border-color: #0d9488; }
.budget-type.selected { border-color: #0d9488; background: #f0fdfa; box-shadow: 0 0 0 3px rgba(13,148,136,.15); }
.budget-type-title { font-size: 14px; font-weight: 700; color: #0f172a; }
.budget-type-sub   { font-size: 12px; color: #64748b; margin-top: 3px; }
.open-bids-note {
  display: flex; align-items: flex-start; gap: 8px;
  padding: 12px 16px; background: #f0fdfa; border-radius: 10px;
  font-size: 13px; color: #0f766e; font-weight: 500;
}

/* Review */
.review-grid { display: flex; flex-direction: column; gap: 0; border: 1px solid #f1f5f9; border-radius: 12px; overflow: hidden; margin-bottom: 1rem; }
.review-row { display: flex; gap: 12px; padding: .75rem 1rem; border-bottom: 1px solid #f8fafc; }
.review-row:last-child { border-bottom: none; }
.review-label { font-size: 12px; font-weight: 700; color: #94a3b8; text-transform: uppercase; letter-spacing: .04em; min-width: 80px; padding-top: 1px; }
.review-val   { font-size: 14px; color: #0f172a; }
.review-val.clamp { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.escrow-note { display: flex; align-items: flex-start; gap: 8px; padding: 10px 14px; background: #fffbeb; border-radius: 10px; font-size: 13px; color: #92400e; margin-bottom: 1rem; }

/* Submitted */
.submitted-state { text-align: center; padding: 1.5rem; }
.submitted-icon { width: 64px; height: 64px; border-radius: 50%; background: #dcfce7; color: #16a34a; font-size: 28px; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-weight: 700; }
.submitted-state h3 { font-size: 22px; font-weight: 800; color: #0f172a; margin-bottom: 8px; }
.submitted-state p  { font-size: 14px; color: #64748b; margin-bottom: 1.5rem; }
.submitted-actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }

/* Nav */
.step-nav { display: flex; justify-content: space-between; align-items: center; }
.next-btn { margin-left: auto; }
.btn-submit {
  width: 100%; height: 52px; border-radius: 12px;
  background: #10b981; color: #fff; border: none; font-size: 16px; font-weight: 800;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: background .15s;
}
.btn-submit:hover:not(:disabled) { background: #059669; }
.btn-submit:disabled { opacity: .6; cursor: not-allowed; }

.form-error { font-size: 13px; color: #dc2626; padding: 8px 12px; background: #fef2f2; border-radius: 8px; margin-bottom: 10px; }

/* Spinner */
.spinner { width: 28px; height: 28px; border: 3px solid #e2e8f0; border-top-color: #0d9488; border-radius: 50%; animation: spin .7s linear infinite; }
.spinner.xs { width: 16px; height: 16px; border-width: 2px; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
