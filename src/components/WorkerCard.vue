<template>
  <RouterLink :to="`/worker/${worker.id}`"
    class="group block no-underline bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all duration-200 hover:border-teal-400 hover:shadow-[0_4px_24px_rgba(13,148,136,0.12)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500">

    <div class="p-[1.1rem]">

      <!-- Top row -->
      <div class="flex items-start gap-3 mb-3">
        <!-- Avatar -->
        <div class="relative flex-shrink-0">
          <img :src="worker.avatar" :alt="worker.name"
            class="w-[52px] h-[52px] rounded-xl object-cover bg-slate-100 transition-transform duration-200 group-hover:scale-105" />
          <span v-if="worker.available"
            title="Available now"
            class="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-pulse-slow"></span>
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1">
            <span class="text-sm font-bold text-slate-900 truncate">{{ worker.name }}</span>
            <svg v-if="worker.verified" width="14" height="14" viewBox="0 0 24 24" fill="#0d9488" class="flex-shrink-0">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div class="text-xs text-slate-500 mt-0.5">{{ worker.trade }}</div>
          <div class="flex items-center gap-0.5 mt-1.5">
            <span v-for="i in 5" :key="i"
              class="text-xs transition-colors duration-150"
              :class="i <= Math.round(worker.rating) ? 'text-amber-400' : 'text-slate-200'">★</span>
            <span class="text-xs font-bold text-slate-900 ml-1">{{ worker.rating }}</span>
            <span class="text-[11px] text-slate-400">({{ worker.reviews }})</span>
          </div>
        </div>

        <!-- Rate -->
        <div class="text-right flex-shrink-0">
          <div class="text-[15px] font-extrabold text-slate-900">{{ worker.rate }}</div>
          <div class="text-[11px] text-slate-400 whitespace-nowrap">{{ worker.rateLabel }}</div>
        </div>
      </div>

      <!-- Badges -->
      <div class="flex flex-wrap gap-1.5 mb-2.5">
        <span v-if="worker.topRated"
          class="inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 transition-colors duration-150 group-hover:bg-amber-200">
          ⭐ Top Rated
        </span>
        <span v-if="worker.tesda"
          class="inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 transition-colors duration-150 group-hover:bg-teal-200">
          ✓ TESDA
        </span>
        <span v-if="worker.verified"
          class="inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-800 transition-colors duration-150 group-hover:bg-green-200">
          ✓ Verified
        </span>
      </div>

      <!-- Tags -->
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span v-for="tag in worker.tags.slice(0, 3)" :key="tag"
          class="text-xs text-slate-500 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-md transition-all duration-150 group-hover:bg-slate-100 group-hover:border-slate-300">
          {{ tag }}
        </span>
      </div>

      <!-- Footer -->
      <div class="flex items-center justify-between pt-2.5 border-t border-slate-50">
        <span class="flex items-center gap-1 text-xs text-slate-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="flex-shrink-0">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          {{ worker.distance }} · {{ worker.location }}
        </span>
        <span class="flex items-center gap-1 text-xs text-slate-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="flex-shrink-0">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
          </svg>
          {{ worker.jobs }} jobs
        </span>
      </div>
    </div>

    <!-- Hover CTA bar — slides up on hover -->
    <div class="h-0 overflow-hidden group-hover:h-10 transition-all duration-200 ease-out bg-teal-600 flex items-center justify-center">
      <span class="text-xs font-bold text-white tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-150 delay-75">
        View Profile →
      </span>
    </div>
  </RouterLink>
</template>

<script setup>
defineProps({ worker: Object })
</script>

<style scoped>
/* Slow pulse for the "available" dot */
@keyframes pulse-slow {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); }
  50%       { opacity: 0.85; box-shadow: 0 0 0 4px rgba(16, 185, 129, 0); }
}
.animate-pulse-slow {
  animation: pulse-slow 2.4s ease-in-out infinite;
}
</style>