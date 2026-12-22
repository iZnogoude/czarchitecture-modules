import '../css/commun.css'
import '../css/portail.css'
import '../css/gestion.css'
import { estGestionALaCharte, estPortailALaCharte, langueDeLaPage, poserIcone, SOUS_TITRE_CONNEXION, texte, TITRE_CARTE } from './portail.js'

/*
 * Portail client et back-office à la charte. Les feuilles de style ne s'appliquent que
 * sous nos deux classes de thème ; ce script ne fait rien ailleurs.
 */
const portail = estPortailALaCharte(document.body)
const gestion = estGestionALaCharte(document.body)

if (portail || gestion) poserIcone(document)

// Avant la connexion, l'application démarre en anglais : on charge la langue de la page
// (celle du serveur). Après la connexion, elle prend celle de la société ou du compte.
function chargerLangueDeLaPage(langue) {
  if (!langue || langue === 'en') return
  setTimeout(() => {
    window.InvoiceShelf.loadLanguage(langue).catch(() => {})
  }, 0)
}

window.InvoiceShelf.booting(() => {
  if (gestion) {
    chargerLangueDeLaPage(langueDeLaPage(document.documentElement.lang))
    return
  }

  if (!portail) return

  // Sous-titre de la connexion : le cœur y réutilise la phrase de l'interrupteur
  // « Accès au portail » de l'écran client. Remplacé sur le portail seulement.
  window.InvoiceShelf.addMessages({
    fr: { customers: { portal_access_text: SOUS_TITRE_CONNEXION.fr } },
    en: { customers: { portal_access_text: SOUS_TITRE_CONNEXION.en } },
  })

  const langue = langueDeLaPage(document.documentElement.lang)

  // Titre de la carte de connexion. La page pose window.customer_page_title (le réglage,
  // qui sert à l'onglet) avant ou après ce script : la propriété rend toujours le nôtre.
  Object.defineProperty(window, 'customer_page_title', {
    configurable: true,
    get: () => texte(TITRE_CARTE, langue),
    set: () => {},
  })

  chargerLangueDeLaPage(langue)
})
