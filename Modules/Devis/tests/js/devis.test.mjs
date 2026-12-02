import { test } from 'node:test'
import assert from 'node:assert/strict'
import { adresseDevis, adresseReponse, boutonsDuCoeurPresents, devisDeLaPage, peutRepondre } from '../../resources/js/devis.js'

test('reconnaît la page d\'un devis du portail', () => {
  assert.deepEqual(devisDeLaPage('/agence-de-test/customer/estimates/12/view'), { societe: 'agence-de-test', id: 12 })
  assert.deepEqual(devisDeLaPage('/agence/customer/estimates/3/view/'), { societe: 'agence', id: 3 })
  assert.equal(devisDeLaPage('/agence/customer/estimates'), null)
  assert.equal(devisDeLaPage('/agence/customer/invoices/3/view'), null)
  assert.equal(devisDeLaPage('/admin/estimates/3/view'), null)
  assert.equal(devisDeLaPage(undefined), null)
})

test('le client répond à un devis envoyé ou consulté, pas aux autres', () => {
  assert.equal(peutRepondre('SENT'), true)
  assert.equal(peutRepondre('VIEWED'), true)
  for (const s of ['DRAFT', 'ACCEPTED', 'REJECTED', 'EXPIRED', undefined]) assert.equal(peutRepondre(s), false)
})

test('adresses de l\'API du portail', () => {
  assert.equal(adresseDevis('agence-de-test', 4), '/api/v1/agence-de-test/customer/estimates/4')
  assert.equal(adresseReponse('agence-de-test', 4), '/api/v1/agence-de-test/customer/estimate/4/status')
})

test('s\'efface quand le cœur affiche ses propres boutons', () => {
  const libelles = ['Accepter le devis', 'Rejeter le devis']
  assert.equal(boutonsDuCoeurPresents([' Accepter le devis ', 'Filtrer'], libelles), true)
  assert.equal(boutonsDuCoeurPresents(['Filtrer', 'Accepter'], libelles), false)
  assert.equal(boutonsDuCoeurPresents([], libelles), false)
})
