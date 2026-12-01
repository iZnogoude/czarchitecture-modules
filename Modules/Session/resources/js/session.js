/**
 * Session perdue devant le back-office.
 *
 * Un portail d'authentification placé devant l'application (proxy) répond à une
 * requête d'API sans session valide par une redirection vers sa page de connexion.
 * Le navigateur la suit en silence : l'appel reçoit une page HTML au lieu de JSON,
 * et l'écran casse (« n.meta is undefined »). Recharger la page laisse le portail
 * afficher sa connexion, puis ramène la personne où elle était.
 */

/** Délai sous lequel on ne recharge pas une deuxième fois (évite une boucle). */
export const DELAI_MIN_MS = 15000

const CLE = 'cz-session-rechargee-le'

function chemin(url, base) {
  try {
    return new URL(url, base).pathname
  } catch {
    return ''
  }
}

/**
 * Vrai si la réponse est celle d'un portail et non de l'API : appel vers /api/,
 * redirigé hors de /api/, reçu en HTML.
 *
 * @param {{ config?: { url?: string, baseURL?: string }, request?: { responseURL?: string }, headers?: Record<string, unknown> }} reponse
 * @param {string} origine adresse de la page, pour résoudre les URL relatives
 */
export function sessionPerdue(reponse, origine) {
  const demande = reponse?.config?.url
  const finale = reponse?.request?.responseURL
  if (!demande || !finale) return false

  const base = reponse.config.baseURL ? new URL(reponse.config.baseURL, origine).href : origine
  if (!chemin(demande, base).startsWith('/api/')) return false
  if (chemin(finale, origine).startsWith('/api/')) return false

  const type = String(reponse.headers?.['content-type'] ?? '')
  return type.includes('text/html')
}

/**
 * Recharge la page, sauf si on vient de le faire.
 *
 * @param {{ getItem(k: string): string | null, setItem(k: string, v: string): void }} memoire
 * @param {() => void} recharger
 * @param {number} maintenant
 * @returns {boolean} vrai si la page est rechargée
 */
export function rechargerUneFois(memoire, recharger, maintenant) {
  const derniere = Number(memoire.getItem(CLE) ?? 0)
  if (maintenant - derniere < DELAI_MIN_MS) return false
  memoire.setItem(CLE, String(maintenant))
  recharger()
  return true
}
