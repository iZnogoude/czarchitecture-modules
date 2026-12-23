<template>
  <BasePage>
    <BasePageHeader :title="host.t('projects')" :help="host.t('projects_help')">
      <template #actions><button type="button" class="bpr-btn bpr-primary" @click="creating = true">{{ host.t('new_project') }}</button></template>
    </BasePageHeader>

    <div class="bpr">
      <div class="bpr-tools">
        <input v-model="query" type="search" :placeholder="host.t('search_projects')" :aria-label="host.t('search_projects')">
        <select v-model="phase" :aria-label="host.t('phase')">
          <option value="">{{ host.t('all_phases') }}</option>
          <option v-for="p in PHASES" :key="p" :value="p">{{ host.t(`phases.${p}`) }}</option>
        </select>
        <label class="bpr-check"><input v-model="archived" type="checkbox"> {{ host.t('show_archived') }}</label>
      </div>
      <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <p v-else-if="projects === null" class="bpr-quiet">{{ host.t('loading') }}</p>
      <div v-else class="bpr-card">
        <p v-if="shown.length === 0" class="bpr-empty">{{ host.t(projects.length ? 'none_match' : archived ? 'none_archived' : 'none_project') }}</p>
        <table v-else>
          <thead><tr><th>{{ host.t('project') }}</th><th>{{ host.t('customer') }}</th><th>{{ host.t('phase') }}</th><th>{{ host.t('contractors') }}</th></tr></thead>
          <tbody>
            <tr v-for="p in shown" :key="p.id">
              <td><router-link :to="`${PAGES}/projects/${p.id}`">{{ p.name }}</router-link><small>{{ p.address }}</small></td>
              <td :data-label="host.t('customer')">{{ p.customer.name }}</td>
              <td :data-label="host.t('phase')"><StatePill :host="host" kind="phases" :value="p.phase" /></td>
              <td :data-label="host.t('contractors')">{{ p.contractors.length }}<small v-if="p.expired_insurances" class="bpr-error">{{ host.t('expired_count', { count: p.expired_insurances }) }}</small></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <ProjectForm v-if="creating" :host="host" @close="creating = false" @saved="(p) => host.go(`projects/${p.id}`)" />
  </BasePage>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import ProjectForm from './ProjectForm.vue'
import { API, matches, PAGES, PHASES, readError } from './shared.js'
import StatePill from './StatePill.vue'

const props = defineProps({ host: { type: Object, required: true } })
const projects = ref(null)
const error = ref('')
const query = ref('')
const phase = ref('')
const archived = ref(false)
const creating = ref(false)
const shown = computed(() => projects.value.filter((p) => (!phase.value || p.phase === phase.value)
  && matches(query.value, [p.name, p.customer.name, p.address, ...p.contractors])))

watch(archived, async (wanted) => {
  projects.value = null
  error.value = ''
  try {
    const { data } = await props.host.client.get(`${API}/projects`, { params: wanted ? { archived: 1 } : {} })
    if (wanted === archived.value) projects.value = data.projects
  } catch (e) {
    error.value = readError(e).general
  }
}, { immediate: true })
</script>
