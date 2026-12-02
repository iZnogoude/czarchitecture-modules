/**
 * Réglages du portail client propres à l'agence, appliqués côté navigateur. Fonctions
 * pures, testées par node --test (tests/js).
 */

/** Classe que le cœur pose sur <body> quand le portail a notre thème. */
export const CLASSE_THEME = 'theme-czarchitecture'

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
