/**
 * Règles de la réponse au devis, sans navigateur : testées par node --test (tests/js).
 */

/** Statuts auxquels le client peut répondre (envoyé, consulté). */
export const STATUTS_OUVERTS = ['SENT', 'VIEWED']

/** Page d'un devis du portail : /<société>/customer/estimates/<id>/view. */
export function devisDeLaPage(chemin) {
  const m = /^\/([^/]+)\/customer\/estimates\/(\d+)\/view\/?$/.exec(String(chemin ?? ''))
  return m ? { societe: decodeURIComponent(m[1]), id: Number(m[2]) } : null
}

export function peutRepondre(statut) {
  return STATUTS_OUVERTS.includes(statut)
}

/** Adresses de l'API du portail (celles du cœur). */
export function adresseDevis(societe, id) {
  return `/api/v1/${encodeURIComponent(societe)}/customer/estimates/${id}`
}

export function adresseReponse(societe, id) {
  return `/api/v1/${encodeURIComponent(societe)}/customer/estimate/${id}/status`
}

/**
 * Le cœur affiche-t-il déjà ses boutons ? (Correctif publié en amont : notre encadré
 * s'efface.) On compare le texte des boutons de la page à ses libellés traduits.
 */
export function boutonsDuCoeurPresents(textesDesBoutons, libelles) {
  const cherches = libelles.map((l) => String(l).trim().toLowerCase()).filter(Boolean)
  return textesDesBoutons.some((t) => cherches.includes(String(t).trim().toLowerCase()))
}
