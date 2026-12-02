import '../css/devis.css'
import { adresseDevis, adresseReponse, boutonsDuCoeurPresents, devisDeLaPage, peutRepondre } from './devis.js'

const MESSAGES = {
  fr: {
    devis: {
      titre: 'Votre réponse',
      texte: 'Ce devis vous convient ? Donnez votre réponse à l\'agence.',
      accepter: 'Accepter le devis',
      refuser: 'Refuser le devis',
      confirmer_accepter: 'Accepter ce devis ? L\'agence en sera prévenue.',
      confirmer_refuser: 'Refuser ce devis ? L\'agence en sera prévenue.',
      confirmer: 'Confirmer',
      annuler: 'Annuler',
      erreur: 'La réponse n\'a pas pu être enregistrée. Réessayez, ou contactez l\'agence.',
    },
  },
  en: {
    devis: {
      titre: 'Your answer',
      texte: 'Does this quote suit you? Let the firm know.',
      accepter: 'Accept quote',
      refuser: 'Decline quote',
      confirmer_accepter: 'Accept this quote? The firm will be notified.',
      confirmer_refuser: 'Decline this quote? The firm will be notified.',
      confirmer: 'Confirm',
      annuler: 'Cancel',
      erreur: 'Your answer could not be saved. Try again, or contact the firm.',
    },
  },
}

const ID_ENCADRE = 'cz-devis-reponse'

window.InvoiceShelf.booting((app, router, extensions) => {
  window.InvoiceShelf.addMessages(MESSAGES)
  const t = (cle) => app.config.globalProperties.$t(cle)
  let enCours = null // page traitée : évite deux encadrés pour la même page
  let affiche = null // page dont l'encadré est affiché

  const retirer = () => {
    affiche = null
    document.getElementById(ID_ENCADRE)?.remove()
  }

  async function surLaPage() {
    const devis = devisDeLaPage(window.location.pathname)
    if (!devis) {
      enCours = null
      retirer()
      return
    }
    const cle = `${devis.societe}/${devis.id}`
    if (enCours === cle) return
    enCours = cle
    retirer()

    let statut
    try {
      const { data } = await extensions.client.get(adresseDevis(devis.societe, devis.id))
      statut = data?.data?.status
    } catch {
      return
    }
    if (enCours !== cle || !peutRepondre(statut)) return

    const place = await attendre(() => document.querySelector('main iframe')?.parentElement)
    if (!place || enCours !== cle) return

    const textes = [...document.querySelectorAll('main button')].map((b) => b.textContent ?? '')
    if (boutonsDuCoeurPresents(textes, [t('estimates.accept_estimate'), t('estimates.reject_estimate')])) return

    place.before(encadre(devis))
    affiche = cle
  }

  function encadre(devis) {
    const bloc = document.createElement('section')
    bloc.id = ID_ENCADRE
    bloc.className = 'cz-devis'
    bloc.setAttribute('aria-labelledby', `${ID_ENCADRE}-titre`)
    bloc.innerHTML = `
      <div class="cz-devis__texte">
        <h2 id="${ID_ENCADRE}-titre"></h2>
        <p></p>
      </div>
      <div class="cz-devis__actions">
        <button type="button" class="cz-devis__bouton" data-statut="REJECTED"></button>
        <button type="button" class="cz-devis__bouton cz-devis__bouton--principal" data-statut="ACCEPTED"></button>
      </div>
      <p class="cz-devis__erreur" role="alert" hidden></p>`
    bloc.querySelector('h2').textContent = t('devis.titre')
    bloc.querySelector('.cz-devis__texte p').textContent = t('devis.texte')
    const [refuser, accepter] = bloc.querySelectorAll('button')
    refuser.textContent = t('devis.refuser')
    accepter.textContent = t('devis.accepter')
    for (const bouton of [refuser, accepter]) {
      bouton.addEventListener('click', () => repondre(devis, bouton.dataset.statut, bloc))
    }
    return bloc
  }

  async function repondre(devis, statut, bloc) {
    const question = statut === 'ACCEPTED' ? t('devis.confirmer_accepter') : t('devis.confirmer_refuser')
    if (!(await confirmer(question))) return

    const boutons = bloc.querySelectorAll('button')
    const erreur = bloc.querySelector('.cz-devis__erreur')
    boutons.forEach((b) => { b.disabled = true })
    erreur.hidden = true
    try {
      await extensions.client.post(adresseReponse(devis.societe, devis.id), { status: statut })
    } catch {
      erreur.textContent = t('devis.erreur')
      erreur.hidden = false
      boutons.forEach((b) => { b.disabled = false })
      return
    }
    // Comme le cœur après une réponse : retour à la liste, qui montre le nouveau statut.
    enCours = null
    retirer()
    router.push({ name: 'customer-portal.estimates', params: { company: devis.societe } })
  }

  /** Fenêtre de confirmation (élément <dialog> natif : clavier et lecteurs d'écran). */
  function confirmer(question) {
    return new Promise((resoudre) => {
      const fenetre = document.createElement('dialog')
      fenetre.className = 'cz-devis-dialogue'
      fenetre.innerHTML = '<p></p><form method="dialog"><button value="non" class="cz-devis__bouton"></button><button value="oui" class="cz-devis__bouton cz-devis__bouton--principal"></button></form>'
      fenetre.querySelector('p').textContent = question
      const [non, oui] = fenetre.querySelectorAll('button')
      non.textContent = t('devis.annuler')
      oui.textContent = t('devis.confirmer')
      fenetre.addEventListener('close', () => {
        resoudre(fenetre.returnValue === 'oui')
        fenetre.remove()
      })
      document.body.append(fenetre)
      fenetre.showModal()
      non.focus()
    })
  }

  router.afterEach(() => { setTimeout(surLaPage, 0) })
  // Vue peut redessiner la page (rechargement des données) et retirer l'encadré : on le
  // remet, seulement s'il était affiché (pas d'appel à l'API à chaque changement).
  new MutationObserver(() => {
    if (affiche && !document.getElementById(ID_ENCADRE)) {
      affiche = null
      enCours = null
      surLaPage().catch(() => {})
    }
  }).observe(document.body, { childList: true, subtree: true })
})

/** Attend un élément rendu par Vue (jusqu'à 5 s). */
function attendre(trouver) {
  return new Promise((resoudre) => {
    const debut = Date.now()
    const essai = () => {
      const el = trouver()
      if (el || Date.now() - debut > 5000) resoudre(el ?? null)
      else setTimeout(essai, 100)
    }
    essai()
  })
}
