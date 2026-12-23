import { ADRESSE_DECONNEXION, estDeconnexion, versConnexion } from './connexion.js'
import { rechargerUneFois, sessionPerdue } from './session.js'

window.InvoiceShelf.booting((_app, router, extensions) => {
  // Le client HTTP de l'hôte : celui de tous les écrans, cœur compris.
  extensions.client.interceptors.response.use((reponse) => {
    // Connexion unique : la déconnexion ferme aussi la session du portail.
    if (window.sso_login && estDeconnexion(reponse, window.location.href)) {
      window.location.assign(ADRESSE_DECONNEXION)
      return new Promise(() => {})
    }

    if (!sessionPerdue(reponse, window.location.href)) return reponse

    const recharge = rechargerUneFois(window.sessionStorage, () => window.location.reload(), Date.now())
    // Page en cours de rechargement : la promesse reste en attente, aucun écran
    // n'affiche d'erreur pendant ce temps.
    return recharge ? new Promise(() => {}) : reponse
  })

  // Session de l'application expirée : la page de connexion est redemandée au serveur,
  // qui passe la main au portail (ConnexionUnique). Une seule fois de suite : si l'API
  // refuse encore la session, la page du cœur s'affiche au lieu de tourner en boucle.
  router.beforeEach((vers, depuis) => {
    if (!window.sso_login || !versConnexion(vers, depuis)) return true
    return !rechargerUneFois(window.sessionStorage, () => window.location.assign(vers.fullPath), Date.now())
  })
})
