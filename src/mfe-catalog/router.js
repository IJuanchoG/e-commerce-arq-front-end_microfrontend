// mfe-catalog owns its own route definitions — loaded by the shell router
export const catalogRoutes = [
  {
    path: '/',
    name: 'catalog',
    component: () => import('./views/CatalogView.vue'),
    meta: { mfe: 'mfe-catalog', title: 'Catalog' }
  }
]
