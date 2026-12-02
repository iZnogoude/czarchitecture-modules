import '../css/charte.css'
import { estPortailALaCharte, langueDeLaPage, SOUS_TITRE_CONNEXION, texte, TITRE_CARTE } from './portail.js'

/*
 * Portail client à la charte. La feuille de style ne s'applique que sous
 * .theme-czarchitecture ; ce script ne fait rien ailleurs (back-office compris).
 */
window.InvoiceShelf.booting(() => {
  if (!estPortailALaCharte(document.body)) return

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

  // Avant la connexion, l'application démarre en anglais : on charge la langue de la
  // page (celle du serveur). Après la connexion, le portail prend celle de la société.
  if (langue && langue !== 'en') {
    setTimeout(() => {
      window.InvoiceShelf.loadLanguage(langue).catch(() => {})
    }, 0)
  }
})
