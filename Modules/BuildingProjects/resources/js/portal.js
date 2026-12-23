/**
 * Pages in the customer portal. The host lets a module register admin pages only, so this
 * relies on three names of its router: 'customer-portal.dashboard', 'customer-portal.login'
 * and the `isCustomerPortal` meta (checked by tests/Feature/PortalTest.php).
 */
const PAGE = /^\/[^/]+\/customer\/documents(\/\d+)?\/?$/

/** `pages`: [path, component] pairs under /{company}/customer. */
export function addPortalPages(router, name, pages, pathname = window.location.pathname) {
  const dashboard = router.getRoutes().find((r) => r.name === 'customer-portal.dashboard')
  if (!dashboard) return false
  const layout = router.resolve({ name: dashboard.name, params: { company: 'x' } }).matched[0]
  router.addRoute({
    path: '/:company/customer',
    component: layout.components.default,
    meta: { isCustomerPortal: true },
    children: pages.map(([path, component], i) => ({ path, name: `${name}.portal.${i}`, component, props: true })),
  })

  // The host sends to its dashboard after signing in: back to the page of the email instead.
  let wanted = PAGE.test(pathname) ? pathname : null
  router.afterEach((to, from) => {
    if (String(to.name).startsWith(`${name}.portal.`)) wanted = null
    if (wanted && to.name === 'customer-portal.dashboard' && from.name === 'customer-portal.login') {
      const page = wanted
      wanted = null
      router.replace(page)
    }
  })
  return true
}
