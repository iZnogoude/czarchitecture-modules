/**
 * Réglages du portail client et du back-office propres à l'agence, appliqués côté
 * navigateur. Fonctions pures, testées par node --test (tests/js).
 */

/** Classe que le cœur pose sur <body> quand le portail a notre thème. */
export const CLASSE_THEME = 'theme-czarchitecture'

/** La même, pour le back-office. */
export const CLASSE_GESTION = 'theme-czarchitecture-gestion'

/** Icône de l'onglet : initiales blanches sur le bleu de la charte. */
export const ICONE = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#156082" d="M0 0h32v32H0z"/>'
  + '<text x="16" y="22.5" text-anchor="middle" font-family="ui-monospace,monospace" font-weight="700" font-size="19" fill="#fff">CZ</text></svg>',
)

/** Titre de la carte de connexion. Le réglage du titre (« CZArchitecture ») sert à
 * l'onglet, où le cœur ajoute devant le titre de la page : « Espace client -
 * CZArchitecture », « Tableau de bord - CZArchitecture ». */
export const TITRE_CARTE = {
  fr: 'Espace client',
  en: 'Client area',
}

/** Sous-titre de la page de connexion, à la place de la phrase de l'écran d'administration. */
export const SOUS_TITRE_CONNEXION = {
  fr: 'Vos devis, factures et paiements, au même endroit.',
  en: 'Your quotes, invoices and payments, all in one place.',
}

export function estPortailALaCharte(body) {
  return Boolean(body?.classList?.contains(CLASSE_THEME))
}

export function estGestionALaCharte(body) {
  return Boolean(body?.classList?.contains(CLASSE_GESTION))
}

/** Remplace les icônes du logiciel (onglet) et la couleur de la barre du navigateur. */
export function poserIcone(document) {
  document.querySelectorAll('link[rel~="icon"], link[rel="mask-icon"]').forEach((lien) => lien.remove())
  const lien = document.createElement('link')
  lien.rel = 'icon'
  lien.type = 'image/svg+xml'
  lien.href = ICONE
  document.head.append(lien)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#FFFFFF')
}

/** Texte de la langue voulue, ou du français. */
export function texte(textes, langue) {
  return textes[langue] ?? textes.fr
}

/**
 * Langue de la page, posée par le serveur (APP_LOCALE) : « fr-FR » → « fr ». Avant la
 * connexion, l'application démarre en anglais ; on la remet dans cette langue.
 */
export function langueDeLaPage(lang) {
  const code = String(lang ?? '').trim().toLowerCase().split(/[-_]/)[0]
  return /^[a-z]{2,3}$/.test(code) ? code : null
}
