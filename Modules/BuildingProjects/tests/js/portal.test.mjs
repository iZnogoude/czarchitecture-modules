import assert from 'node:assert/strict'
import test from 'node:test'
import { addPortalPages } from '../../resources/js/portal.js'

/** The part of the host's router that the portal pages rely on. */
function fakeRouter(names = ['customer-portal.dashboard']) {
  const router = { added: [], replaced: [], after: null }
  return Object.assign(router, {
    getRoutes: () => names.map((name) => ({ name })),
    resolve: () => ({ matched: [{ components: { default: 'layout' } }] }),
    addRoute: (route) => router.added.push(route),
    afterEach: (hook) => { router.after = hook },
    replace: (path) => router.replaced.push(path),
  })
}
const LOGIN = { name: 'customer-portal.login' }
const DASHBOARD = { name: 'customer-portal.dashboard' }

test('pages use the layout and the sign-in of the portal', () => {
  const router = fakeRouter()
  assert.equal(addPortalPages(router, 'm', [['documents', 'page']], '/x'), true)
  assert.equal(router.added[0].component, 'layout')
  assert.deepEqual(router.added[0].meta, { isCustomerPortal: true })
  assert.equal(router.added[0].children[0].name, 'm.portal.0')
})

test('signing in leads back to the page of the email, once', () => {
  const router = fakeRouter()
  addPortalPages(router, 'm', [], '/firm/customer/documents/12')
  router.after(LOGIN, {})
  router.after(DASHBOARD, LOGIN)
  router.after(DASHBOARD, LOGIN)
  assert.deepEqual(router.replaced, ['/firm/customer/documents/12'])
})

test('other addresses, and pages already seen, are left alone', () => {
  for (const path of ['/firm/customer/invoices', '//evil.test/customer/documents', '/admin/customers/1']) {
    const router = fakeRouter()
    addPortalPages(router, 'm', [], path)
    router.after(DASHBOARD, LOGIN)
    assert.deepEqual(router.replaced, [], path)
  }
  const router = fakeRouter()
  addPortalPages(router, 'm', [], '/firm/customer/documents')
  router.after({ name: 'm.portal.0' }, {})
  router.after(DASHBOARD, LOGIN)
  assert.deepEqual(router.replaced, [])
})

test('a host without the expected portal keeps working', () => {
  assert.equal(addPortalPages(fakeRouter([]), 'm', [], '/'), false)
})
