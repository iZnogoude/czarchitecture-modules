// node --test Modules/Session/tests/js/*.test.mjs
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DELAI_MIN_MS, rechargerUneFois, sessionPerdue } from '../../resources/js/session.js'

const ORIGINE = 'https://gestion.exemple.test/admin/suppliers'

function reponse({ url = '/api/v1/suppliers?page=1', baseURL, finale, type = 'application/json' } = {}) {
  return {
    config: { url, baseURL },
    request: { responseURL: finale ?? new URL(url, 'https://gestion.exemple.test').href },
    headers: { 'content-type': type },
  }
}

test('réponse normale de l\'API : rien', () => {
  assert.equal(sessionPerdue(reponse(), ORIGINE), false)
})

test('appel d\'API redirigé vers la page de connexion du portail : session perdue', () => {
  const r = reponse({ finale: 'https://gestion.exemple.test/authelia/?rd=x', type: 'text/html; charset=utf-8' })
  assert.equal(sessionPerdue(r, ORIGINE), true)
})

test('URL relative à un baseURL', () => {
  const r = reponse({ url: 'v1/bills', baseURL: '/api/', finale: 'https://gestion.exemple.test/connexion', type: 'text/html' })
  assert.equal(sessionPerdue(r, ORIGINE), true)
})

test('HTML venu de l\'API elle-même (aperçu d\'e-mail) : rien', () => {
  const r = reponse({ url: '/api/v1/invoices/1/send/preview', type: 'text/html' })
  assert.equal(sessionPerdue(r, ORIGINE), false)
})

test('requête hors API (page, script) : rien', () => {
  const r = reponse({ url: '/modules/scripts/aide', finale: 'https://gestion.exemple.test/authelia/', type: 'text/html' })
  assert.equal(sessionPerdue(r, ORIGINE), false)
})

test('redirection hors API mais en JSON : rien', () => {
  const r = reponse({ finale: 'https://gestion.exemple.test/autre', type: 'application/json' })
  assert.equal(sessionPerdue(r, ORIGINE), false)
})

test('réponse incomplète (pas de requête XHR) : rien', () => {
  assert.equal(sessionPerdue({ config: { url: '/api/v1/me' }, headers: {} }, ORIGINE), false)
  assert.equal(sessionPerdue(undefined, ORIGINE), false)
})

function memoire() {
  const m = new Map()
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }
}

test('recharge une fois, puis plus avant le délai, puis de nouveau après', () => {
  const mem = memoire()
  let n = 0
  const recharger = () => { n++ }
  assert.equal(rechargerUneFois(mem, recharger, 100000), true)
  assert.equal(rechargerUneFois(mem, recharger, 100000 + DELAI_MIN_MS - 1), false)
  assert.equal(rechargerUneFois(mem, recharger, 100000 + DELAI_MIN_MS), true)
  assert.equal(n, 2)
})
