<template>
  <BasePage>
    <BasePageHeader title="Demandes" />

    <div class="dem">
      <section class="dem-carte" aria-labelledby="dem-liste">
        <h2 id="dem-liste" class="dem-titre">Reçues du site <span v-if="total" class="dem-discret">({{ total }})</span></h2>
        <p v-if="chargement" class="dem-discret">Chargement…</p>
        <p v-else-if="erreurListe" class="dem-erreur" role="alert">{{ erreurListe }}</p>
        <p v-else-if="demandes.length === 0" class="dem-discret">Aucune demande pour l'instant.</p>
        <ul v-else class="dem-liste">
          <li v-for="d in demandes" :key="d.id">
            <button
              type="button"
              class="dem-entree"
              :class="{ 'dem-non-lue': !d.lue, 'dem-active': choisie?.id === d.id }"
              :aria-current="choisie?.id === d.id ? 'true' : undefined"
              @click="ouvrir(d)"
            >
              <span class="dem-ligne">
                <strong>{{ d.nom }}</strong>
                <span v-if="!d.lue" class="dem-pastille">Nouvelle</span>
              </span>
              <span class="dem-ligne dem-discret">
                {{ date(d.recue_le) }} · {{ SOURCES[d.source] }}<template v-if="d.parcours"> · {{ PARCOURS[d.parcours] }}</template><template v-if="d.commune"> · {{ d.commune }}</template>
              </span>
            </button>
          </li>
        </ul>
        <nav v-if="pages > 1" class="dem-pages" aria-label="Pages des demandes">
          <button type="button" class="dem-bouton" :disabled="page <= 1" @click="charger(page - 1)">← Plus récentes</button>
          <span class="dem-discret">Page {{ page }} / {{ pages }}</span>
          <button type="button" class="dem-bouton" :disabled="page >= pages" @click="charger(page + 1)">Plus anciennes →</button>
        </nav>
      </section>

      <section class="dem-carte" aria-labelledby="dem-fiche" aria-live="polite">
        <h2 id="dem-fiche" class="dem-titre">{{ choisie ? nomComplet(choisie.contact) : 'Fiche' }}</h2>
        <p v-if="!choisie && !chargementFiche" class="dem-discret">Choisissez une demande dans la liste.</p>
        <p v-if="chargementFiche" class="dem-discret">Chargement…</p>
        <p v-if="erreurFiche" class="dem-erreur" role="alert">{{ erreurFiche }}</p>
        <template v-if="choisie && !chargementFiche">
          <dl class="dem-details">
            <dt>Reçue le</dt><dd>{{ date(choisie.recue_le) }}</dd>
            <dt>Source</dt><dd>{{ SOURCES[choisie.source] }}<template v-if="choisie.parcours"> · {{ PARCOURS[choisie.parcours] }}</template></dd>
            <dt>E-mail</dt><dd><a :href="`mailto:${choisie.contact.email}`">{{ choisie.contact.email }}</a></dd>
            <dt>Téléphone</dt><dd><a :href="`tel:${choisie.contact.telephone}`">{{ choisie.contact.telephone }}</a></dd>
            <dt>Consentement</dt><dd>{{ date(choisie.consentement_le) }}</dd>
          </dl>
          <h3 class="dem-sous-titre">Réponses</h3>
          <dl class="dem-reponses">
            <template v-for="(r, i) in choisie.reponses" :key="i">
              <dt>{{ r.question }}</dt>
              <dd>{{ r.reponse }}</dd>
            </template>
          </dl>
        </template>
      </section>
    </div>
  </BasePage>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const props = defineProps({
  client: { type: [Function, Object], required: true },
})

const SOURCES = { questionnaire: 'Questionnaire de découverte', message: 'Message court' }
const PARCOURS = { particulier: 'Particulier', pro: 'Professionnel' }

const demandes = ref([])
const page = ref(1)
const pages = ref(1)
const total = ref(0)
const chargement = ref(false)
const erreurListe = ref('')
const choisie = ref(null)
const chargementFiche = ref(false)
const erreurFiche = ref('')

function date(iso) {
  return new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'long', timeStyle: 'short' }).format(new Date(iso))
}
function nomComplet(contact) {
  return [contact.prenom, contact.nom].filter(Boolean).join(' ')
}

async function charger(n = 1) {
  chargement.value = true
  erreurListe.value = ''
  try {
    const { data } = await props.client.get('/api/v1/demandes', { params: { page: n } })
    demandes.value = data.demandes
    page.value = data.page
    pages.value = data.pages
    total.value = data.total
  } catch (e) {
    erreurListe.value = e?.response?.data?.message || 'Impossible de charger les demandes.'
  } finally {
    chargement.value = false
  }
}

async function ouvrir(d) {
  chargementFiche.value = true
  erreurFiche.value = ''
  try {
    const { data } = await props.client.get(`/api/v1/demandes/${d.id}`)
    choisie.value = data.demande
    d.lue = true
  } catch (e) {
    erreurFiche.value = e?.response?.data?.message || 'Impossible d\'ouvrir la demande.'
  } finally {
    chargementFiche.value = false
  }
}

onMounted(() => charger(1))
</script>

<style scoped>
/* Styles autonomes (règle du SDK) : seules les variables de thème de l'hôte sont reprises. */
.dem { display: grid; gap: 1.25rem; grid-template-columns: minmax(16rem, 1fr) minmax(0, 2fr); align-items: start; }
@media (max-width: 64rem) { .dem { grid-template-columns: minmax(0, 1fr); } }
.dem-carte { background: var(--color-surface); border: 1px solid var(--color-line-default); border-radius: var(--radius-xl, 0.75rem); padding: 1.25rem; }
.dem-titre { font-size: 1.05rem; font-weight: 600; color: var(--color-heading); margin: 0 0 0.75rem; }
.dem-sous-titre { font-size: 0.95rem; font-weight: 600; color: var(--color-heading); margin: 1.25rem 0 0.5rem; }
.dem-liste { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.4rem; }
.dem-entree { width: 100%; text-align: left; display: grid; gap: 0.15rem; padding: 0.6rem 0.75rem; border: 1px solid transparent; border-radius: var(--radius-lg, 0.5rem); background: var(--color-surface-secondary); color: var(--color-body); cursor: pointer; font-size: 0.875rem; }
.dem-entree:hover { background: var(--color-hover); }
.dem-active { border-color: var(--color-primary-500); }
.dem-non-lue strong { color: var(--color-heading); }
.dem-ligne { display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; }
.dem-pastille { font-size: 0.7rem; font-weight: 600; padding: 0.05rem 0.45rem; border-radius: 999px; background: var(--color-primary-50); color: var(--color-primary-600); }
.dem-details, .dem-reponses { display: grid; grid-template-columns: minmax(8rem, max-content) 1fr; gap: 0.35rem 1rem; margin: 0; font-size: 0.875rem; color: var(--color-body); }
.dem-details dt, .dem-reponses dt { color: var(--color-muted); }
.dem-details dd, .dem-reponses dd { margin: 0; white-space: pre-line; }
.dem-discret { color: var(--color-muted); font-size: 0.85rem; margin: 0; }
.dem-erreur { color: var(--color-alert-error-text); font-size: 0.875rem; margin: 0; }
.dem-pages { display: flex; justify-content: space-between; align-items: center; margin-top: 0.75rem; gap: 0.5rem; }
.dem-bouton { border: 1px solid var(--color-line-default); border-radius: var(--radius-lg, 0.5rem); padding: 0.35rem 0.7rem; background: var(--color-surface); color: var(--color-heading); cursor: pointer; font-size: 0.8rem; }
.dem-bouton:disabled { opacity: 0.5; cursor: default; }
.dem-entree:focus-visible, .dem-bouton:focus-visible { outline: 2px solid var(--color-primary-500); outline-offset: 2px; }
</style>
