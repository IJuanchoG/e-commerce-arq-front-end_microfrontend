import { createRouter, createWebHashHistory } from 'vue-router'
import { catalogRoutes } from '@/mfe-catalog/router'
import { cartRoutes } from '@/mfe-cart/router'
import { accountRoutes } from '@/mfe-account/router'

/**
 * Shell router: aggregates route modules from each MFE domain.
 * Each domain registers its own routes independently — the shell just composes them.
 * All views use dynamic import() for lazy loading (simulates independent bundles).
 */
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    ...catalogRoutes,
    ...cartRoutes,
    ...accountRoutes
  ]
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = `${to.meta.title} — ShopMFE`
  }
})

export default router
