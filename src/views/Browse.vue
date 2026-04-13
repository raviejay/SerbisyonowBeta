<template>
  <div class="page">
    <div class="browse-header">
      <div class="browse-header-inner">
        <h1>Find Workers Near You</h1>
        <div class="search-bar">
          <div class="search-input-wrap">
            <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input v-model="searchQ" type="text" placeholder="Search by name or skill…" class="search-input" />
          </div>
          <div class="search-input-wrap loc">
            <svg class="search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <input v-model="locationQ" type="text" placeholder="Metro Manila" class="search-input" />
          </div>
        </div>
      </div>
    </div>

    <div class="browse-body">
      <div class="browse-body-inner">
        <!-- Filter bar -->
        <div class="filter-bar">
          <span class="result-count"><strong>{{ filtered.length }}</strong> workers</span>
          <div class="filters">
            <select v-model="filters.trade" class="filter-select">
              <option value="">All services</option>
              <option v-for="s in services" :key="s.id" :value="s.id">{{ s.label }}</option>
            </select>
            <select v-model.number="filters.rating" class="filter-select">
              <option :value="0">Any rating</option>
              <option :value="4.0">4.0★ & up</option>
              <option :value="4.5">4.5★ & up</option>
              <option :value="4.8">4.8★ & up</option>
            </select>
            <button class="filter-avail-btn" @click="toggleAvail">
              <span class="avail-dot" :class="filters.availNow ? 'on' : ''"></span>
              {{ filters.availNow ? 'Available now' : 'Any time' }}
            </button>
            <select v-model="sortBy" class="filter-select">
              <option value="rating">Top rated</option>
              <option value="distance">Nearest</option>
              <option value="jobs">Most jobs</option>
            </select>
            <button v-if="hasFilters" class="clear-btn" @click="resetFilters">Clear all</button>
          </div>
        </div>

        <!-- Active filter pills -->
        <div v-if="hasFilters" class="active-filters">
          <span v-if="filters.trade" class="filter-pill">
            {{ tradeLabel }}
            <button @click="filters.trade = ''">×</button>
          </span>
          <span v-if="filters.rating" class="filter-pill">
            {{ filters.rating }}★+
            <button @click="filters.rating = 0">×</button>
          </span>
          <span v-if="filters.availNow" class="filter-pill">
            Available Now
            <button @click="filters.availNow = false">×</button>
          </span>
        </div>

        <!-- Grid -->
        <div v-if="filtered.length" class="workers-grid">
          <WorkerCard v-for="w in filtered" :key="w.id" :worker="w" />
        </div>
        <div v-else class="no-results">
          <p>🔍</p>
          <h3>No workers found</h3>
          <p>Try adjusting your search or filters.</p>
          <button class="btn-primary" @click="resetFilters">Reset Filters</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import { workers, services } from '../data/mock'
import WorkerCard from '../components/WorkerCard.vue'

const route    = useRoute()
const searchQ  = ref(route.query.q  || '')
const locationQ = ref('')
const sortBy   = ref('rating')

const filters = reactive({
  trade:    route.query.trade || '',
  rating:   0,
  availNow: false,
})

const tradeLabel = computed(() => services.find(s => s.id === filters.trade)?.label || '')
const hasFilters = computed(() => filters.trade || filters.rating || filters.availNow)

const filtered = computed(() => {
  let r = [...workers]
  if (searchQ.value) {
    const q = searchQ.value.toLowerCase()
    r = r.filter(w => w.name.toLowerCase().includes(q) || w.trade.toLowerCase().includes(q) || w.tags.some(t => t.toLowerCase().includes(q)))
  }
  if (filters.trade)    r = r.filter(w => w.tradeId === filters.trade)
  if (filters.rating)   r = r.filter(w => w.rating >= filters.rating)
  if (filters.availNow) r = r.filter(w => w.available)
  if (sortBy.value === 'rating')   r.sort((a,b) => b.rating - a.rating)
  if (sortBy.value === 'distance') r.sort((a,b) => parseFloat(a.distance) - parseFloat(b.distance))
  if (sortBy.value === 'jobs')     r.sort((a,b) => b.jobs - a.jobs)
  return r
})

function toggleAvail() { filters.availNow = !filters.availNow }
function resetFilters() {
  filters.trade = ''; filters.rating = 0; filters.availNow = false; searchQ.value = ''
}
</script>

<style scoped>
.browse-header { background:#fff;border-bottom:1px solid #f1f5f9; }
.browse-header-inner { max-width:1200px;margin:0 auto;padding:1.5rem 1.5rem 1.25rem; }
.browse-header-inner h1 { font-size:22px;font-weight:800;color:#0f172a;margin-bottom:1rem; }
.search-bar { display:flex;gap:10px;flex-wrap:wrap;max-width:640px; }
.search-input-wrap { display:flex;align-items:center;gap:8px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;padding:0 12px;flex:1;min-width:160px; }
.search-input-wrap.loc { flex:0 0 160px; }
.search-input-wrap:focus-within{border-color:#0d9488;background:#fff;}
.search-icon { color:#94a3b8;flex-shrink:0; }
.search-input { background:none;border:none;outline:none;font-size:14px;color:#0f172a;width:100%;height:40px; }
.search-input::placeholder{color:#94a3b8;}

.browse-body { background:#f8fafc;min-height:60vh; }
.browse-body-inner { max-width:1200px;margin:0 auto;padding:1.5rem; }

.filter-bar { background:#fff;border:1.5px solid #f1f5f9;border-radius:12px;padding:.875rem 1.25rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px; }
.result-count { font-size:13px;color:#64748b; }
.result-count strong { color:#0f172a; }
.filters { display:flex;flex-wrap:wrap;gap:8px;align-items:center; }
.filter-select { height:32px;padding:0 10px;font-size:13px;border:1.5px solid #e2e8f0;border-radius:20px;background:#fff;color:#374151;outline:none;cursor:pointer;transition:border-color .15s; }
.filter-select:focus{border-color:#0d9488;}
.filter-avail-btn { display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;font-size:13px;border:1.5px solid #e2e8f0;border-radius:20px;background:#fff;color:#374151;cursor:pointer;transition:all .15s; }
.filter-avail-btn:hover{border-color:#0d9488;}
.avail-dot { width:8px;height:8px;border-radius:50%;background:#d1d5db;flex-shrink:0; }
.avail-dot.on { background:#10b981; }
.clear-btn { background:none;border:none;font-size:12px;color:#94a3b8;cursor:pointer;padding:4px 8px;border-radius:6px; }
.clear-btn:hover{color:#374151;background:#f1f5f9;}

.active-filters { display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px; }
.filter-pill { display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;padding:4px 10px;background:#f0fdfa;color:#0d9488;border-radius:20px;border:1px solid #99f6e4; }
.filter-pill button { background:none;border:none;cursor:pointer;color:#0d9488;font-size:14px;line-height:1;padding:0; }

.workers-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px; }

.no-results { text-align:center;padding:4rem 1rem; }
.no-results p:first-child { font-size:48px;margin-bottom:.75rem; }
.no-results h3 { font-size:18px;font-weight:700;color:#0f172a;margin-bottom:6px; }
.no-results p  { font-size:14px;color:#64748b;margin-bottom:1.25rem; }
</style>
