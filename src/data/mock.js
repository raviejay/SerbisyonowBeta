// src/data/mock.js
export const services = [
  { id: 'plumbing',    label: 'Plumbing',    icon: '🔧', color: 'bg-blue-50'    },
  { id: 'electrical',  label: 'Electrical',  icon: '⚡', color: 'bg-yellow-50'  },
  { id: 'carpentry',   label: 'Carpentry',   icon: '🪚', color: 'bg-orange-50'  },
  { id: 'painting',    label: 'Painting',    icon: '🎨', color: 'bg-pink-50'    },
  { id: 'aircon',      label: 'Aircon',      icon: '❄️', color: 'bg-cyan-50'   },
  { id: 'cleaning',    label: 'Cleaning',    icon: '🧹', color: 'bg-green-50'   },
  { id: 'welding',     label: 'Welding',     icon: '🔩', color: 'bg-gray-50'    },
  { id: 'landscaping', label: 'Landscaping', icon: '🌿', color: 'bg-emerald-50' },
]

export const workers = [
  {
    id: 'w1', name: 'Juan dela Cruz', trade: 'Master Electrician', tradeId: 'electrical',
    avatar: 'https://i.pravatar.cc/150?img=12',
    rating: 4.9, reviews: 127, jobs: 450, distance: '1.2 km', location: 'Makati City',
    rate: '₱500', rateLabel: 'per hour', available: true, verified: true, tesda: true, topRated: true,
    experience: '8 years', onTime: '98%', repeatRate: '85%',
    tags: ['Electrical Wiring', 'Panel Upgrade', 'Lighting', 'Safety Inspection'],
    about: 'Licensed Master Electrician with 8 years of experience in residential and commercial projects. I specialize in complete electrical rewiring, panel upgrades, and energy-efficient lighting installations. TESDA NC II certified. Safety and quality workmanship always.',
  },
  {
    id: 'w2', name: 'Maria Santos', trade: 'Licensed Plumber', tradeId: 'plumbing',
    avatar: 'https://i.pravatar.cc/150?img=47',
    rating: 4.8, reviews: 93, jobs: 320, distance: '2.1 km', location: 'BGC, Taguig',
    rate: '₱450', rateLabel: 'per hour', available: true, verified: true, tesda: true, topRated: true,
    experience: '6 years', onTime: '95%', repeatRate: '80%',
    tags: ['Leak Repair', 'Pipe Installation', 'Water Heater', 'Bathroom Fixtures'],
    about: 'Professional plumber with 6 years of hands-on experience. I handle everything from simple leak repairs to full bathroom plumbing installations. Reliable, clean, and always on time.',
  },
  {
    id: 'w3', name: 'Roberto Reyes', trade: 'Master Carpenter', tradeId: 'carpentry',
    avatar: 'https://i.pravatar.cc/150?img=33',
    rating: 4.7, reviews: 68, jobs: 210, distance: '3.5 km', location: 'Mandaluyong',
    rate: '₱600', rateLabel: 'per day', available: false, verified: true, tesda: false, topRated: false,
    experience: '10 years', onTime: '92%', repeatRate: '75%',
    tags: ['Custom Furniture', 'Cabinet Making', 'Wood Flooring', 'Door Frames'],
    about: 'Skilled carpenter with over 10 years crafting custom furniture and built-ins for homes across Metro Manila. Precise measurements, clean finishes, and durable construction on every project.',
  },
  {
    id: 'w4', name: 'Carlo Bautista', trade: 'Aircon Technician', tradeId: 'aircon',
    avatar: 'https://i.pravatar.cc/150?img=52',
    rating: 4.6, reviews: 44, jobs: 180, distance: '0.8 km', location: 'Pasig City',
    rate: '₱800', rateLabel: 'per unit', available: true, verified: true, tesda: true, topRated: false,
    experience: '5 years', onTime: '96%', repeatRate: '78%',
    tags: ['AC Cleaning', 'Installation', 'Repair', 'Freon Recharge'],
    about: 'Certified aircon technician specializing in residential and light commercial HVAC systems. Fast, affordable cleaning, installation, and repair. All brands serviced. Available 7 days a week.',
  },
  {
    id: 'w5', name: 'Ana Gonzales', trade: 'Professional Painter', tradeId: 'painting',
    avatar: 'https://i.pravatar.cc/150?img=25',
    rating: 4.9, reviews: 55, jobs: 140, distance: '4.2 km', location: 'Quezon City',
    rate: '₱500', rateLabel: 'per day', available: true, verified: false, tesda: false, topRated: true,
    experience: '4 years', onTime: '99%', repeatRate: '90%',
    tags: ['Interior Painting', 'Exterior Painting', 'Epoxy Flooring', 'Waterproofing'],
    about: 'Detail-oriented painter with 4 years in interior and exterior projects. I use high-quality materials and pay close attention to prep work — the key to a long-lasting finish.',
  },
  {
    id: 'w6', name: 'Pedro Villanueva', trade: 'Deep Cleaning Specialist', tradeId: 'cleaning',
    avatar: 'https://i.pravatar.cc/150?img=61',
    rating: 4.5, reviews: 31, jobs: 95, distance: '5.0 km', location: 'Marikina City',
    rate: '₱1,200', rateLabel: 'per session', available: false, verified: true, tesda: false, topRated: false,
    experience: '3 years', onTime: '90%', repeatRate: '70%',
    tags: ['Deep Cleaning', 'Move-in/Move-out', 'Post-construction', 'Office Cleaning'],
    about: 'Professional cleaning specialist with a trained team. We handle deep cleaning, post-renovation cleanup, and move-in/move-out services using commercial-grade tools and eco-friendly products.',
  },
]

export const testimonials = [
  {
    name: 'Patricia Cruz', service: 'Electrical', location: 'Makati',
    avatar: 'https://i.pravatar.cc/40?img=5',
    text: 'Nahanap ko yung magandang electrician sa loob ng 30 minuto. Legit na legit! Malinis trabaho at maayos mag-explain ng problema.',
  },
  {
    name: 'Miguel Torres', service: 'Plumbing', location: 'BGC',
    avatar: 'https://i.pravatar.cc/40?img=8',
    text: 'Posted my plumbing job at 8am, had 3 bids by 9am. Napili ko yung may pinakamataas na rating — hindi ako nabigo.',
  },
  {
    name: 'Sophia Lim', service: 'Carpentry', location: 'Pasig',
    avatar: 'https://i.pravatar.cc/40?img=15',
    text: 'GCash payment is super convenient and I felt safe knowing my money was held until the job was done. Will use again!',
  },
]

export const stats = [
  { value: '2,400+', label: 'Verified Workers'  },
  { value: '18,000+', label: 'Jobs Completed'   },
  { value: '4.8★',   label: 'Average Rating'    },
  { value: '98%',    label: 'Satisfaction Rate' },
]

export const urgencies = [
  { id: 'asap',  icon: '🔴', label: 'ASAP'      },
  { id: 'today', icon: '🟡', label: 'Today'     },
  { id: 'week',  icon: '🟢', label: 'This Week' },
  { id: 'flex',  icon: '⚪', label: 'Flexible'  },
]
