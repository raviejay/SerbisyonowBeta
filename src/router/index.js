import { createRouter, createWebHistory } from 'vue-router'
import Home          from '../views/Home.vue'
import Browse        from '../views/Browse.vue'
import PostJob       from '../views/PostJob.vue'
import Dashboard     from '../views/Dashboard.vue'
import WorkerProfile from '../views/WorkerProfile.vue'

const routes = [
  { path: '/',           component: Home          },
  { path: '/browse',     component: Browse        },
  { path: '/post-job',   component: PostJob       },
  { path: '/dashboard',  component: Dashboard     },
  { path: '/worker/:id', component: WorkerProfile },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})
