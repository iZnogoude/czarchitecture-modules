// node --test Modules/Session/tests/js/*.test.mjs
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { estDeconnexion, versConnexion } from '../../resources/js/connexion.js'

const PAGE = 'https://gestion.exemple.test/admin/dashboard'

test('déconnexion du back-office reconnue, avec ou sans baseURL', () => {
  assert.equal(estDeconnexion({ config: { url: '/auth/logout' } }, PAGE), true)
  assert.equal(estDeconnexion({ config: { url: 'auth/logout', baseURL: '/' } }, PAGE), true)
})

test('déconnexion du portail client et autres appels : rien', () => {
  assert.equal(estDeconnexion({ config: { url: '/agence/customer/logout' } }, PAGE), false)
  assert.equal(estDeconnexion({ config: { url: '/api/v1/me' } }, PAGE), false)
  assert.equal(estDeconnexion(undefined, PAGE), false)
})

test('écran ouvert vers la connexion : repasse par le serveur ; premier chargement : non', () => {
  assert.equal(versConnexion({ path: '/login' }, { matched: [{}] }), true)
  assert.equal(versConnexion({ path: '/login' }, { matched: [] }), false)
  assert.equal(versConnexion({ path: '/admin/invoices' }, { matched: [{}] }), false)
})
