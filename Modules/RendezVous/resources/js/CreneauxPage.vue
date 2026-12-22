<template>
  <BasePage>
    <BasePageHeader title="Rendez-vous" />

    <div class="rdv">
      <section class="rdv-carte" aria-labelledby="rdv-semaine">
        <header class="rdv-entete">
          <button type="button" class="rdv-bouton" @click="decaler(-7)">← Semaine précédente</button>
          <h2 id="rdv-semaine" class="rdv-titre">Semaine du {{ libelleJour(lundi) }}</h2>
          <button type="button" class="rdv-bouton" @click="decaler(7)">Semaine suivante →</button>
        </header>

        <p v-if="chargement" class="rdv-discret">Chargement…</p>
        <p v-else-if="erreurListe" class="rdv-erreur" role="alert">{{ erreurListe }}</p>

        <ol v-else class="rdv-jours">
          <li v-for="jour in jours" :key="jour.date" class="rdv-jour">
            <h3 class="rdv-jour-titre">{{ libelleJour(jour.date) }}</h3>
            <p v-if="jour.creneaux.length === 0" class="rdv-discret">Aucun créneau.</p>
            <ul v-else class="rdv-creneaux">
              <li v-for="c in jour.creneaux" :key="c.id" class="rdv-creneau" :class="{ 'rdv-reserve': c.reservation, 'rdv-passe': c.passe }">
                <div class="rdv-ligne">
                  <span class="rdv-heure">{{ heure(c.debut) }} – {{ heure(c.fin) }}</span>
                  <span v-for="t in c.types" :key="t" class="rdv-pastille">{{ TYPES[t] }}</span>
                  <span v-if="c.reservation" class="rdv-etat">Réservé · {{ TYPES[c.reservation.type] }}</span>
                  <span v-else-if="c.passe" class="rdv-etat rdv-discret">Passé</span>
                  <button
                    v-if="!c.reservation && !c.passe"
                    type="button"
                    class="rdv-lien"
                    :aria-label="`Supprimer le créneau du ${libelleJour(c.debut)} à ${heure(c.debut)}`"
                    @click="supprimer(c)"
                  >Supprimer</button>
                  <button
                    v-if="c.reservation && !c.passe"
                    type="button"
                    class="rdv-lien"
                    :aria-label="`Annuler le rendez-vous de ${c.reservation.nom} du ${libelleJour(c.debut)} à ${heure(c.debut)}`"
                    @click="annuler(c)"
                  >Annuler le rendez-vous</button>
                </div>
                <dl v-if="c.reservation" class="rdv-details">
                  <dt>Nom</dt><dd>{{ c.reservation.nom }}</dd>
                  <dt>E-mail</dt><dd><a :href="`mailto:${c.reservation.email}`">{{ c.reservation.email }}</a></dd>
                  <dt>Téléphone</dt><dd><a :href="`tel:${c.reservation.telephone}`">{{ c.reservation.telephone }}</a></dd>
                  <template v-if="c.reservation.message"><dt>Message</dt><dd class="rdv-message">{{ c.reservation.message }}</dd></template>
                  <dt>Réservé le</dt><dd>{{ libelleJour(c.reservation.reservee_le) }} à {{ heure(c.reservation.reservee_le) }}</dd>
                </dl>
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <section class="rdv-carte" aria-labelledby="rdv-ajout">
        <h2 id="rdv-ajout" class="rdv-titre">Ouvrir un créneau</h2>
        <form class="rdv-formulaire" novalidate @submit.prevent="ajouter">
          <label class="rdv-champ">
            <span>Date</span>
            <input v-model="nouveau.date" type="date" required>
          </label>
          <label class="rdv-champ">
            <span>Heure de début</span>
            <input v-model="nouveau.heure" type="time" step="900" required>
          </label>
          <label class="rdv-champ">
            <span>Durée</span>
            <select v-model.number="nouveau.duree">
              <option v-for="d in DUREES" :key="d" :value="d">{{ d }} min</option>
            </select>
          </label>
          <fieldset class="rdv-champ">
            <legend>Types proposés</legend>
            <label v-for="(libelle, cle) in TYPES" :key="cle" class="rdv-case">
              <input v-model="nouveau.types" type="checkbox" :value="cle"> {{ libelle }}
            </label>
          </fieldset>
          <p v-if="erreurAjout" class="rdv-erreur" role="alert">{{ erreurAjout }}</p>
          <button type="submit" class="rdv-bouton rdv-principal" :disabled="envoi">Ouvrir le créneau</button>
        </form>
      </section>
    </div>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'

const props = defineProps({
  client: { type: [Function, Object], required: true },
  notifier: { type: Function, required: true },
})

const TYPES = { telephone: 'Téléphone', visio: 'Visio', presentiel: 'Présentiel' }
const DUREES = [30, 45, 60, 90, 120]
const FUSEAU = 'Europe/Paris'

const lundi = ref(lundiDe(new Date()))
const creneaux = ref([])
const chargement = ref(false)
const erreurListe = ref('')
const erreurAjout = ref('')
const envoi = ref(false)
const nouveau = reactive({ date: '', heure: '09:00', duree: 60, types: ['telephone', 'visio'] })

/** Les sept jours de la semaine affichée, avec leurs créneaux (dates de Paris). */
const jours = computed(() => Array.from({ length: 7 }, (_, i) => {
  const date = ajouterJours(lundi.value, i)
  return { date, creneaux: creneaux.value.filter((c) => jourParis(c.debut) === date) }
}))

function lundiDe(d) {
  const jour = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const decalage = (jour.getUTCDay() + 6) % 7
  jour.setUTCDate(jour.getUTCDate() - decalage)
  return jour.toISOString().slice(0, 10)
}
function ajouterJours(iso, n) {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}
function jourParis(iso) {
  return new Intl.DateTimeFormat('fr-CA', { timeZone: FUSEAU, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(iso))
}
function libelleJour(iso) {
  const d = iso.length === 10 ? new Date(`${iso}T12:00:00Z`) : new Date(iso)
  return new Intl.DateTimeFormat('fr-FR', { timeZone: FUSEAU, weekday: 'long', day: 'numeric', month: 'long' }).format(d)
}
function heure(iso) {
  return new Intl.DateTimeFormat('fr-FR', { timeZone: FUSEAU, hour: '2-digit', minute: '2-digit' }).format(new Date(iso))
}
function premierMessage(erreur, defaut) {
  const data = erreur?.response?.data
  const champs = data?.errors ? Object.values(data.errors).flat() : []
  return champs[0] || data?.message || defaut
}

async function charger() {
  chargement.value = true
  erreurListe.value = ''
  try {
    const { data } = await props.client.get('/api/v1/rendez-vous/creneaux', { params: { du: lundi.value, au: ajouterJours(lundi.value, 6) } })
    creneaux.value = data.creneaux
  } catch (e) {
    erreurListe.value = premierMessage(e, 'Impossible de charger les créneaux.')
  } finally {
    chargement.value = false
  }
}

function decaler(n) {
  lundi.value = ajouterJours(lundi.value, n)
  charger()
}

async function ajouter() {
  erreurAjout.value = ''
  if (!nouveau.date || !nouveau.heure) { erreurAjout.value = 'Indiquez la date et l\'heure de début.'; return }
  if (nouveau.types.length === 0) { erreurAjout.value = 'Cochez au moins un type de rendez-vous.'; return }
  envoi.value = true
  try {
    await props.client.post('/api/v1/rendez-vous/creneaux', { debut: `${nouveau.date}T${nouveau.heure}`, duree: nouveau.duree, types: nouveau.types })
    props.notifier('success', 'Créneau ouvert.')
    lundi.value = lundiDe(new Date(`${nouveau.date}T12:00:00`))
    await charger()
  } catch (e) {
    erreurAjout.value = premierMessage(e, 'Le créneau n\'a pas pu être ouvert.')
  } finally {
    envoi.value = false
  }
}

async function supprimer(c) {
  if (!window.confirm(`Supprimer le créneau du ${libelleJour(c.debut)} à ${heure(c.debut)} ?`)) return
  try {
    await props.client.delete(`/api/v1/rendez-vous/creneaux/${c.id}`)
    props.notifier('success', 'Créneau supprimé.')
    await charger()
  } catch (e) {
    props.notifier('error', premierMessage(e, 'Le créneau n\'a pas pu être supprimé.'))
  }
}

async function annuler(c) {
  const question = `Annuler le rendez-vous de ${c.reservation.nom} du ${libelleJour(c.debut)} à ${heure(c.debut)} ?\n`
    + 'La personne sera prévenue par e-mail et le créneau redeviendra libre.'
  if (!window.confirm(question)) return
  try {
    await props.client.post(`/api/v1/rendez-vous/reservations/${c.reservation.id}/annulation`)
    props.notifier('success', 'Rendez-vous annulé : la personne est prévenue par e-mail.')
    await charger()
  } catch (e) {
    props.notifier('error', premierMessage(e, 'Le rendez-vous n\'a pas pu être annulé.'))
  }
}

onMounted(charger)
</script>

<style scoped>
/* Styles autonomes (règle du SDK) : seules les variables de thème de l'hôte sont reprises. */
.rdv { display: grid; gap: 1.25rem; grid-template-columns: minmax(0, 2fr) minmax(16rem, 1fr); align-items: start; }
@media (max-width: 64rem) { .rdv { grid-template-columns: minmax(0, 1fr); } }
.rdv-carte { background: var(--color-surface); border: 1px solid var(--color-line-default); border-radius: var(--radius-xl, 0.75rem); padding: 1.25rem; }
.rdv-entete { display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
.rdv-titre { font-size: 1.05rem; font-weight: 600; color: var(--color-heading); margin: 0 0 0.75rem; }
.rdv-entete .rdv-titre { margin: 0; }
.rdv-jours, .rdv-creneaux { list-style: none; margin: 0; padding: 0; }
.rdv-jour { padding: 0.75rem 0; border-top: 1px solid var(--color-line-default); }
.rdv-jour-titre { font-size: 0.9rem; font-weight: 600; color: var(--color-heading); margin: 0 0 0.5rem; }
.rdv-jour-titre::first-letter { text-transform: uppercase; }
.rdv-creneau { padding: 0.5rem 0.75rem; border-radius: var(--radius-lg, 0.5rem); background: var(--color-surface-secondary); margin-bottom: 0.5rem; }
.rdv-reserve { background: var(--color-status-green-bg); }
.rdv-passe { opacity: 0.6; }
.rdv-ligne { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; color: var(--color-body); }
.rdv-heure { font-weight: 600; color: var(--color-heading); font-variant-numeric: tabular-nums; }
.rdv-pastille { font-size: 0.75rem; padding: 0.1rem 0.5rem; border-radius: 999px; background: var(--color-surface-muted); color: var(--color-body); }
.rdv-etat { font-size: 0.85rem; font-weight: 600; color: var(--color-status-green); }
.rdv-details { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; margin: 0.5rem 0 0; font-size: 0.875rem; color: var(--color-body); }
.rdv-details dt { color: var(--color-muted); }
.rdv-details dd { margin: 0; }
.rdv-message { white-space: pre-line; }
.rdv-discret { color: var(--color-muted); font-size: 0.875rem; margin: 0; }
.rdv-erreur { color: var(--color-alert-error-text); font-size: 0.875rem; margin: 0; }
.rdv-formulaire { display: grid; gap: 0.9rem; }
.rdv-champ { display: grid; gap: 0.3rem; font-size: 0.875rem; color: var(--color-body); border: 0; padding: 0; margin: 0; }
/* Cases à cocher exclues : le thème hôte dessine leur coche en image de fond, qu'un `background` effacerait. */
.rdv-champ input:not([type="checkbox"]), .rdv-champ select { border: 1px solid var(--color-line-default); border-radius: var(--radius-lg, 0.5rem); padding: 0.45rem 0.6rem; background: var(--color-surface); color: var(--color-heading); }
.rdv-champ legend { margin-bottom: 0.3rem; }
.rdv-case { display: flex; gap: 0.4rem; align-items: center; }
.rdv-bouton { border: 1px solid var(--color-line-default); border-radius: var(--radius-lg, 0.5rem); padding: 0.45rem 0.8rem; background: var(--color-surface); color: var(--color-heading); cursor: pointer; font-size: 0.875rem; }
.rdv-bouton:hover { background: var(--color-hover); }
.rdv-principal { background: var(--color-primary-500); border-color: var(--color-primary-500); color: #fff; }
.rdv-principal:hover { background: var(--color-primary-600); }
.rdv-principal:disabled { opacity: 0.6; cursor: wait; }
.rdv-lien { margin-left: auto; border: 0; background: none; color: var(--color-alert-error-text); cursor: pointer; font-size: 0.85rem; text-decoration: underline; }
.rdv-bouton:focus-visible, .rdv-lien:focus-visible, .rdv-champ input:focus-visible, .rdv-champ select:focus-visible { outline: 2px solid var(--color-primary-500); outline-offset: 2px; }
</style>
