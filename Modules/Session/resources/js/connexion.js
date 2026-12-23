/** Page de connexion, avec la demande de fermer aussi la session du portail. */
export const ADRESSE_DECONNEXION = '/login?deconnexion=1'

/**
 * Vrai si la réponse est celle de la déconnexion du back-office (pas du portail client).
 *
 * @param {{ config?: { url?: string, baseURL?: string } }} reponse
 * @param {string} origine adresse de la page, pour résoudre les URL relatives
 */
export function estDeconnexion(reponse, origine) {
  const demande = reponse?.config?.url
  if (!demande) return false
  try {
    const base = reponse.config.baseURL ? new URL(reponse.config.baseURL, origine).href : origine
    return new URL(demande, base).pathname === '/auth/logout'
  } catch {
    return false
  }
}

/**
 * Vrai quand un écran déjà ouvert mène à la connexion. Au premier chargement, la page
 * vient du serveur, qui a déjà choisi de l'afficher (secours) : on la laisse.
 *
 * @param {{ path: string }} vers
 * @param {{ matched: unknown[] }} depuis
 */
export function versConnexion(vers, depuis) {
  return vers.path === '/login' && depuis.matched.length > 0
}
