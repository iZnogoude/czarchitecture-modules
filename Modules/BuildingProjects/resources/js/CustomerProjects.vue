<template>
  <section class="bpr bpr-card">
    <div class="bpr-card-head">
      <h2>{{ host.t('projects') }}</h2>
      <button type="button" class="bpr-btn" @click="creating = true">{{ host.t('new_project') }}</button>
    </div>
    <p v-if="error" class="bpr-empty bpr-error" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="projects === null" class="bpr-empty">{{ host.t('loading') }}</p>
    <p v-else-if="projects.length === 0" class="bpr-empty">{{ host.t('none_project') }}</p>
    <table v-else>
      <thead><tr><th>{{ host.t('project') }}</th><th>{{ host.t('phase') }}</th><th>{{ host.t('contractors') }}</th></tr></thead>
      <tbody>
        <tr v-for="p in projects" :key="p.id">
          <td><router-link :to="`${PAGES}/projects/${p.id}`">{{ p.name }}</router-link></td>
          <td :data-label="host.t('phase')"><StatePill :host="host" kind="phases" :value="p.phase" /></td>
          <td :data-label="host.t('contractors')">{{ p.contractors.join(', ') || '0' }}</td>
        </tr>
      </tbody>
    </table>
    <ProjectForm v-if="creating" :host="host" :customer-id="customerId" @close="creating = false" @saved="(p) => host.go(`projects/${p.id}`)" />
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import ProjectForm from './ProjectForm.vue'
import { API, PAGES, readError } from './shared.js'
import StatePill from './StatePill.vue'

const props = defineProps({ host: { type: Object, required: true }, customerId: { type: Number, required: true } })
const projects = ref(null)
const error = ref('')
const creating = ref(false)

onMounted(async () => {
  try {
    projects.value = (await props.host.client.get(`${API}/projects`, { params: { customer_id: props.customerId } })).data.projects
  } catch (e) {
    error.value = readError(e).general
  }
})
</script>
