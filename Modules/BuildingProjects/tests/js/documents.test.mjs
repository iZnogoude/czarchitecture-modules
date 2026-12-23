import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { answerOf, formatAmount, parseAmount, rounds, sentence, stateOf, who } from '../../resources/js/documents.js'
import { MESSAGES } from '../../resources/js/messages.js'

const t = (key, values = {}) => `${key}(${Object.values(values).filter((v) => v !== undefined).join(',')})`
const doc = { state: 'running', project: { customer: 'Mrs Sample' }, contractor: { name: 'Masonry' }, step: { label: 'Review', actor: 'office' } }

test('people are named when the document knows them', () => {
  assert.equal(who({ actor: 'customer' }, t, doc), 'Mrs Sample')
  assert.equal(who({ actor: 'contractor' }, t, { ...doc, contractor: null }), 'actors.contractor()')
  assert.equal(who({ actor: 'type', actor_label: 'Engineer' }, t, doc), 'Engineer')
  assert.equal(who({ actor: 'customer' }, t), 'actors.customer()')
})

test('the state says whose turn it is', () => {
  assert.deepEqual(stateOf(doc, t), { tone: 'amber', text: 'your_turn(Review)' })
  assert.deepEqual(stateOf({ ...doc, step: { label: 'X', actor: 'customer' } }, t), { tone: 'blue', text: 'waiting_for(Mrs Sample)' })
  assert.equal(stateOf({ ...doc, state: 'refused', step: null }, t).tone, 'red')
})

test('amounts are read as typed and written with their currency', () => {
  assert.equal(parseAmount('18 400,50'), '18400.50')
  assert.equal(parseAmount('18\u202F400'), '18400')
  assert.equal(parseAmount(''), '')
  assert.match(formatAmount(1840050, 'EUR', 'fr-FR'), /18.400,50.€/)
  assert.equal(formatAmount(null, 'EUR', 'fr-FR'), '')
  assert.equal(formatAmount(1050, null, 'en-GB'), '10.50')
})

test('steps are grouped by round and keep their number', () => {
  assert.deepEqual(rounds([{ round: 1 }, { round: 1 }, { round: 2 }]).map((g) => g.steps.map((s) => s.number)), [[1, 2], [3]])
})

test('a history entry says how the answer came and why', () => {
  const text = sentence({ kind: 'accepted', data: { step: 'Approval', version: 2, actor: 'customer', channel: 'email', comment: 'Fine' } }, t, doc)
  assert.equal(text, 'events.accepted(Approval,2) answer_received(Mrs Sample,channels.email()) comment_was(Fine)')
})

test('both languages have the same texts, and every key used exists', () => {
  const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? keys(v, `${p}${k}.`) : `${p}${k}`))
  const fr = keys(MESSAGES.fr.building_projects)
  assert.deepEqual(fr, keys(MESSAGES.en.building_projects))

  const folder = new URL('../../resources/js/', import.meta.url)
  for (const file of readdirSync(folder, { recursive: true }).filter((f) => /\.(js|vue)$/.test(f))) {
    for (const [, key] of readFileSync(new URL(file, folder), 'utf8').matchAll(/\bt\('([a-z_.]+)'/g)) assert.ok(fr.includes(key), `${file}: ${key}`)
  }
})

test('a customer who was not told is for the office to deal with', () => {
  assert.deepEqual(stateOf({ ...doc, step: { label: 'X', actor: 'customer', untold: true } }, t), { tone: 'amber', text: 'customer_untold(Mrs Sample)' })
})

test('an answer given in the portal is said so', () => {
  assert.equal(sentence({ kind: 'accepted', data: { step: 'Approval', version: 1, actor: 'customer', channel: 'portal' } }, t, doc), 'events.accepted(Approval,1) answered_in_portal()')
  assert.equal(answerOf({ state: 'done', action: 'decision' }).key, 'accepted')
  assert.equal(answerOf({ state: 'done', action: 'task' }).key, 'done')
  assert.equal(answerOf({ state: 'refused', action: 'decision' }).tone, 'red')
})
