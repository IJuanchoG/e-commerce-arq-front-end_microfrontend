// mfe-account owns its own route definitions — loaded by the shell router
export const accountRoutes = [
  {
    path: '/account',
    name: 'account',
    component: () => import('./views/AccountView.vue'),
    meta: { mfe: 'mfe-account', title: 'Account' }
  }
]
