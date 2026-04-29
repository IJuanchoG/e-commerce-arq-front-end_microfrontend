// mfe-cart owns its own route definitions — loaded by the shell router
export const cartRoutes = [
  {
    path: '/cart',
    name: 'cart',
    component: () => import('./views/CartView.vue'),
    meta: { mfe: 'mfe-cart', title: 'Cart' }
  }
]
