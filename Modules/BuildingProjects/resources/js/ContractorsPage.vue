<template>
  <BasePage>
    <BasePageHeader :title="host.t('contractors')" :help="host.t('contractors_help')">
      <template #actions>
        <button type="button" class="bpr-btn" @click="editingLists = true">{{ host.t('lists') }}</button>
        <button type="button" class="bpr-btn bpr-primary" @click="creating = true">{{ host.t('new_contractor') }}</button>
      </template>
    </BasePageHeader>

    <div class="bpr">
      <div class="bpr-tools">
        <input v-model="query" type="search" :placeholder="host.t('search')" :aria-label="host.t('search')">
        <select v-model="trade" :aria-label="host.t('trade')">
          <option value="">{{ host.t('all_trades') }}</option>
          <option v-for="[id, label] in trades" :key="id" :value="id">{{ label }}</option>
        </select>
        <select v-model="insurance" :aria-label="host.t('insurance')">
          <option value="">{{ host.t('all_insurances') }}</option>
          <option v-for="s in INSURANCE_STATES" :key="s" :value="s">{{ host.t(`insurance_states.${s}`) }}</option>
        </select>
        <label class="bpr-check"><input v-model="archived" type="checkbox"> {{ host.t('show_archived') }}</label>
      </div>
      <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <p v-else-if="contractors === null" class="bpr-quiet">{{ host.t('loading') }}</p>
      <div v-else class="bpr-card">
        <p v-if="shown.length === 0" class="bpr-empty">{{ host.t(contractors.length ? 'none_match' : archived ? 'none_archived' : 'none_contractor') }}</p>
        <table v-else>
          <thead><tr><th>{{ host.t('contractor') }}</th><th>{{ host.t('trade') }}</th><th>{{ host.t('contact') }}</th><th>{{ host.t('insurance') }}</th><th>{{ host.t('projects') }}</th></tr></thead>
          <tbody>
            <tr v-for="c in shown" :key="c.id">
              <td><router-link :to="`${PAGES}/contractors/${c.id}`">{{ c.name }}</router-link><small>{{ c.type.label }}</small></td>
              <td :data-label="host.t('trade')">{{ c.trade.label }}</td>
              <td :data-label="host.t('contact')">{{ c.contacts[0]?.name }}<small>{{ c.contacts[0]?.phone }}</small></td>
              <td :data-label="host.t('insurance')"><StatePill :host="host" kind="insurance_states" :value="c.insurance_status" /><small v-if="c.insurance_until">{{ host.t('until_short', { date: formatDate(c.insurance_until, host.t('locale')) }) }}</small></td>
              <td :data-label="host.t('projects')">{{ c.projects_count }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <ContractorForm v-if="creating" :host="host" @close="creating = false" @saved="(c) => host.go(`contractors/${c.id}`)" />
    <ListsDialog v-if="editingLists" :host="host" @close="closeLists" />
  </BasePage>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import ContractorForm from './ContractorForm.vue'
import ListsDialog from './ListsDialog.vue'
import { API, formatDate, INSURANCE_STATES, matches, PAGES, readError } from './shared.js'
import StatePill from './StatePill.vue'

const props = defineProps({ host: { type: Object, required: true } })
const contractors = ref(null)
const error = ref('')
const query = ref('')
const trade = ref('')
const insurance = ref('')
const archived = ref(false)
const creating = ref(false)
const editingLists = ref(false)
/** Only the trades present in the list: any other would show nothing. */
const trades = computed(() => [...new Map((contractors.value ?? []).map((c) => [c.trade.id, c.trade.label]))]
  .sort((a, b) => a[1].localeCompare(b[1])))
const shown = computed(() => contractors.value.filter((c) => (!trade.value || c.trade.id === trade.value)
  && (!insurance.value || c.insurance_status === insurance.value)
  && matches(query.value, [c.name, c.type.label, c.trade.label, ...c.contacts.flatMap((k) => [k.name, k.email])])))

async function load() {
  const wanted = archived.value
  error.value = ''
  try {
    const { data } = await props.host.client.get(`${API}/contractors`, { params: wanted ? { archived: 1 } : {} })
    if (wanted === archived.value) contractors.value = data.contractors
  } catch (e) {
    error.value = readError(e).general
  }
}
function closeLists() {
  editingLists.value = false
  load() // a type or a trade may have been renamed
}
watch(archived, () => {
  contractors.value = null
  trade.value = ''
  load()
}, { immediate: true })
</script>
