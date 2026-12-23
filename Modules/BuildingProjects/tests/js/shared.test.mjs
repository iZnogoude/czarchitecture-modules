import assert from 'node:assert/strict'
import test from 'node:test'
import { MESSAGES } from '../../resources/js/messages.js'
import { formatDate, matches, readError } from '../../resources/js/shared.js'

test('search ignores case, accents and word order', () => {
  assert.ok(matches('elec demo', ['Démo Élec', 'Électricité']))
  assert.ok(matches('', []))
  assert.ok(!matches('elec roof', ['Démo Élec']))
})

test('dates keep their day whatever the time zone', () => {
  assert.equal(formatDate('2027-01-10', 'fr-FR'), '10/01/2027')
  assert.equal(formatDate(null, 'fr-FR'), '')
})

test('API errors become codes', () => {
  assert.deepEqual(readError({ response: { status: 422, data: { errors: { name: ['required'] } } } }), { fields: { name: 'required' }, general: 'fields' })
  assert.equal(readError({ response: { status: 409, data: { message: 'option_in_use' } } }).general, 'option_in_use')
  assert.equal(readError(new Error('offline')).general, 'network')
})

test('both languages have the same texts and placeholders', () => {
  const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => typeof v === 'object' ? flat(v, `${p}${k}.`) : [`${p}${k} ${(v.match(/\{\w+\}/g) ?? []).sort()}`])
  assert.deepEqual(flat(MESSAGES.fr).sort(), flat(MESSAGES.en).sort())
})
