import assert from 'node:assert/strict'
import test from 'node:test'
import { createClient, pageOf, stateOf, translator } from '../../resources/js/contractors/client.js'
import { MESSAGES } from '../../resources/js/messages.js'

const base = '/agency/customer/contractors'
const reply = (status, data) => ({ ok: status < 400, status, json: async () => data, blob: async () => 'blob' })

function browser(...replies) {
  const calls = []
  globalThis.document = { cookie: 'a=1; XSRF-TOKEN=tok%3D' }
  globalThis.window = { location: { pathname: base } }
  globalThis.fetch = async (url, options) => { calls.push({ url, ...options }); return replies.shift() }
  return calls
}

test('reads the page from the address', () => {
  assert.deepEqual(pageOf(base, base), { name: 'home' })
  assert.deepEqual(pageOf(`${base}/documents/12`, base), { name: 'document', id: 12 })
  assert.deepEqual(pageOf(`${base}/password`, base), { name: 'password' })
  assert.deepEqual(pageOf(`${base}/documents/12x`, base), { name: 'home' })
})

test('fills the texts, and leaves unknown keys readable', () => {
  const t = translator({ a: { b: 'Hi {name}, {other}' } })
  assert.equal(t('a.b', { name: '$& {other}' }), 'Hi $& {other}, {other}')
  assert.equal(t('a.c'), 'a.c')
})

test('sends the CSRF token, and JSON or a form', async () => {
  const calls = browser(reply(200, { ok: 1 }), reply(204))
  const client = createClient(() => {})
  assert.deepEqual(await client.post('/x', { a: 1 }), { data: { ok: 1 } })
  assert.equal(calls[0].headers['X-XSRF-TOKEN'], 'tok=')
  assert.equal(calls[0].body, '{"a":1}')
  const form = new FormData()
  assert.deepEqual(await client.post('/x', form), { data: null })
  assert.equal(calls[1].body, form)
  assert.equal(calls[1].headers['Content-Type'], undefined)
})

test('renews an expired session once', async () => {
  const calls = browser(reply(419), reply(200), reply(200, 'done'))
  assert.deepEqual(await createClient(() => {}).post('/x'), { data: 'done' })
  assert.deepEqual(calls.map((c) => c.url), ['/x', base, '/x'])
  browser(reply(419), reply(200), reply(419, null))
  await assert.rejects(createClient(() => {}).post('/x'), (e) => e.response.status === 419)
})

test('says when signed out, with the error of the server', async () => {
  let out = 0
  browser(reply(401, { message: 'signed_out' }), reply(409, { message: 'changed' }))
  const client = createClient(() => { out++ })
  await assert.rejects(client.get('/x'))
  await assert.rejects(client.get('/x'), (e) => e.response.data.message === 'changed')
  assert.equal(out, 1)
})

test('has words and a colour for every state, in both languages', () => {
  for (const { building_projects: m } of Object.values(MESSAGES)) {
    const t = translator(m)
    for (const state of Object.keys(m.contractors_portal.states)) {
      const s = stateOf({ state }, t, 'Agency')
      assert.ok(!s.text.includes('{') && !s.text.includes('states.') && s.tone, state)
    }
    assert.deepEqual(stateOf({ state: 'handed_over', handover: { label: 'Go' } }, t, ''), { tone: 'green', text: 'Go' })
  }
})
