# SerBisyoNow — Vue 3 + Vite + Tailwind CSS

> "Hanap ng tapat na trabahador, madali na!"

## Quick Start

```bash
# 1. Extract the archive
tar -xzf serbisyonow-vue-starter.tar.gz
cd serbisyonow

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# Open: http://localhost:5173

# 4. Build for production
npm run build
```

---

## Project Structure

```
src/
├── main.js                  # App entry point
├── App.vue                  # Root layout (navbar + footer + router-view)
├── style.css                # Tailwind + Google Fonts + global component classes
├── router/
│   └── index.js             # Vue Router (hash history)
├── data/
│   └── mock.js              # Sample workers, services, testimonials, stats
├── components/
│   ├── AppNavbar.vue        # Sticky top nav with mobile hamburger menu
│   └── WorkerCard.vue       # Reusable worker listing card
└── views/
    ├── Home.vue             # Landing page — hero, categories, how-it-works, CTA
    ├── Browse.vue           # Search + filter workers sidebar layout
    ├── PostJob.vue          # 5-step job posting wizard with progress bar
    └── WorkerProfile.vue    # Full worker profile + date/time booking modal
```

---

## Routes

| Path                    | View          | Description                         |
|-------------------------|---------------|-------------------------------------|
| /                       | Home          | Marketing landing page              |
| /browse                 | Browse        | Search & filter all workers         |
| /browse?trade=plumber   | Browse        | Pre-filtered by trade               |
| /post-job               | PostJob       | 5-step job posting wizard           |
| /worker/:id             | WorkerProfile | Worker detail page with booking     |

---

## Design System

Fonts (Google Fonts):
- Display/headings: Sora (700, 800)
- Body: DM Sans (400, 500, 600)

Color Palette:
- Primary:  blue-600 (#2563eb) — buttons, accents
- Accent:   amber-400 (#fbbf24) — stars, Top Rated badge
- Success:  emerald-500 — available dot, verified badges
- Surface:  slate-50/100 — backgrounds, cards

Global component classes in style.css:
  .btn-primary    Blue CTA button
  .btn-secondary  White outlined button
  .btn-ghost      Hover-only ghost button
  .card           White rounded card with shadow
  .card-hover     Card with lift + blue shadow on hover
  .badge-blue     Blue pill (TESDA)
  .badge-green    Green pill (Verified)
  .badge-amber    Amber pill (Top Rated)
  .badge-gray     Gray pill (tags)
  .input          Form input with blue focus ring
  .label          Uppercase form field label

---

## Next Steps — Backend Integration

### Supabase
```bash
npm install @supabase/supabase-js
```

Replace mock.js data with real Supabase queries:
```js
import { createClient } from '@supabase/supabase-js'
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

const { data: workers } = await supabase
  .from('workers')
  .select('*')
  .eq('is_verified', true)
  .order('rating', { ascending: false })
```

Phone OTP login:
```js
await supabase.auth.signInWithOtp({ phone: '+639171234567' })
await supabase.auth.verifyOtp({ phone, token, type: 'sms' })
```

Real-time bids:
```js
supabase.channel('bids')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'bids' },
    payload => { /* notify customer */ })
  .subscribe()
```

---

## Suggested Next Components

- [ ] AuthModal.vue          — OTP phone login/signup
- [ ] BidCard.vue            — Bid comparison for customers
- [ ] JobStatusTracker.vue   — Live job progress updates
- [ ] WorkerDashboard.vue    — Earnings & active jobs
- [ ] NotificationPanel.vue  — Push notification feed
- [ ] MapView.vue            — Worker locations on Google Maps
- [ ] ReviewForm.vue         — Post-job rating & review
- [ ] GCashPayment.vue       — Payment checkout wrapper

---

Built with love for the Philippines
