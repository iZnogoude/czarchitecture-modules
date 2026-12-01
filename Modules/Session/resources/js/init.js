import { rechargerUneFois, sessionPerdue } from './session.js'

window.InvoiceShelf.booting((_app, _router, extensions) => {
  // Le client HTTP de l'hôte : celui de tous les écrans, cœur compris.
  extensions.client.interceptors.response.use((reponse) => {
    if (!sessionPerdue(reponse, window.location.href)) return reponse

    const recharge = rechargerUneFois(window.sessionStorage, () => window.location.reload(), Date.now())
    // Page en cours de rechargement : la promesse reste en attente, aucun écran
    // n'affiche d'erreur pendant ce temps.
    return recharge ? new Promise(() => {}) : reponse
  })
})
