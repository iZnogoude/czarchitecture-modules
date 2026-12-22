import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estGestionALaCharte, estPortailALaCharte, ICONE, langueDeLaPage, texte, TITRE_CARTE } from '../../resources/js/portail.js'

const corps = (...classes) => ({ classList: { contains: (c) => classes.includes(c) } })

test('reconnaît le portail à la charte par la classe du body', () => {
  assert.equal(estPortailALaCharte(corps('h-full', 'theme-czarchitecture')), true)
  assert.equal(estPortailALaCharte(corps('theme-invoiceshelf')), false)
  assert.equal(estPortailALaCharte(null), false)
})

test('titre de la carte dans la langue de la page, français par défaut', () => {
  assert.equal(texte(TITRE_CARTE, 'fr'), 'Espace client')
  assert.equal(texte(TITRE_CARTE, 'en'), 'Client area')
  assert.equal(texte(TITRE_CARTE, 'de'), 'Espace client')
  assert.equal(texte(TITRE_CARTE, null), 'Espace client')
})

test('langue de la page', () => {
  assert.equal(langueDeLaPage('fr'), 'fr')
  assert.equal(langueDeLaPage('fr-FR'), 'fr')
  assert.equal(langueDeLaPage('pt_BR'), 'pt')
  assert.equal(langueDeLaPage(''), null)
  assert.equal(langueDeLaPage('<script>'), null)
})

test('distingue le back-office du portail', () => {
  assert.equal(estGestionALaCharte(corps('theme-czarchitecture-gestion')), true)
  assert.equal(estGestionALaCharte(corps('theme-czarchitecture')), false)
  assert.equal(estPortailALaCharte(corps('theme-czarchitecture-gestion')), false)
  assert.match(ICONE, /^data:image\/svg\+xml,%3Csvg/)
})
