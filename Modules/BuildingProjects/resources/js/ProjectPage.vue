<template>
  <BasePage>
    <router-link class="bpr-back" :to="`${PAGES}/projects`">← {{ host.t('back_projects') }}</router-link>
    <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="!project" class="bpr-quiet">{{ host.t('loading') }}</p>
    <template v-else>
      <BasePageHeader :title="project.name">
        <div class="bpr-pills"><StatePill :host="host" kind="phases" :value="project.phase" /><span v-if="project.archived" class="bpr-pill bpr-grey">{{ host.t('archived') }}</span></div>
        <template #actions>
          <button v-if="project.archived" type="button" class="bpr-btn" @click="restore">{{ host.t('restore') }}</button>
          <template v-else>
            <button type="button" class="bpr-btn" @click="archiving = true">{{ host.t('archive') }}</button>
            <button type="button" class="bpr-btn bpr-primary" @click="editing = true">{{ host.t('edit') }}</button>
          </template>
        </template>
      </BasePageHeader>

      <div class="bpr">
        <p v-if="expired" class="bpr-notice bpr-red">{{ host.t('project_expired', { names: expired }) }}</p>
        <div class="bpr-two">
          <section class="bpr-card">
            <div class="bpr-card-head">
              <h2>{{ host.t('project_contractors') }}</h2>
              <button v-if="!project.archived" type="button" class="bpr-btn" @click="adding = true">{{ host.t('add_contractor') }}</button>
            </div>
            <p v-if="project.lots.length === 0" class="bpr-empty">{{ host.t('no_lot') }}</p>
            <table v-else>
              <thead><tr><th>{{ host.t('lot') }}</th><th>{{ host.t('contractor') }}</th><th>{{ host.t('insurance') }}</th><th v-if="!project.archived"><span class="bpr-hidden">{{ host.t('remove') }}</span></th></tr></thead>
              <tbody>
                <tr v-for="l in project.lots" :key="l.id">
                  <td><strong>{{ l.label }}</strong></td>
                  <td><router-link :to="`${PAGES}/contractors/${l.contractor.id}`">{{ l.contractor.name }}</router-link><small>{{ l.contractor.contact?.phone }}</small></td>
                  <td :data-label="host.t('insurance')"><StatePill :host="host" kind="insurance_states" :value="l.contractor.insurance_status" /></td>
                  <td v-if="!project.archived"><button type="button" class="bpr-link" :aria-label="host.t('remove_named', { name: `${l.contractor.name}, ${l.label}` })" @click="removing = l">{{ host.t('remove') }}</button></td>
                </tr>
              </tbody>
            </table>
          </section>
          <section class="bpr-card bpr-pad">
            <h2>{{ host.t('project') }}</h2>
            <dl>
              <dt>{{ host.t('customer') }}</dt>
              <dd><router-link v-if="project.customer.exists" :to="`/admin/customers/${project.customer.id}/view`">{{ project.customer.name }}</router-link><template v-else>{{ project.customer.name }} ({{ host.t('customer_deleted') }})</template></dd>
              <dt>{{ host.t('address') }}</dt><dd>{{ project.address || host.t('to_fill') }}</dd>
              <dt>{{ host.t('starts_on') }}</dt><dd>{{ formatDate(project.starts_on, host.t('locale')) || host.t('not_set') }}</dd>
            </dl>
          </section>
        </div>
        <ProjectDocuments :host="host" :project="project" />
      </div>

      <ProjectForm v-if="editing" :host="host" :project="project" @close="editing = false" @saved="(p) => { project = p; editing = false }" />
      <LotForm v-if="adding" :host="host" :project-id="project.id" @close="adding = false" @saved="(p) => { project = p; adding = false }" />
      <ConfirmDialog v-if="removing" :host="host" :title="host.t('confirm_remove_title')" :text="host.t('confirm_remove', { name: removing.contractor.name, lot: removing.label })" :submit-label="host.t('remove')" :action="remove" @close="removing = null" />
      <ConfirmDialog v-if="archiving" :host="host" :title="host.t('archive')" :text="host.t('confirm_archive_project', { name: project.name })" :submit-label="host.t('archive')" :action="archive" @close="archiving = false" />
    </template>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
import LotForm from './LotForm.vue'
import ProjectDocuments from './ProjectDocuments.vue'
import ProjectForm from './ProjectForm.vue'
import { API, formatDate, PAGES, readError } from './shared.js'
import StatePill from './StatePill.vue'

const props = defineProps({ host: { type: Object, required: true }, id: { type: [String, Number], required: true } })
const project = ref(null)
const error = ref('')
const editing = ref(false)
const adding = ref(false)
const removing = ref(null)
const archiving = ref(false)
const url = `${API}/projects/${props.id}`
const expired = computed(() => [...new Set(project.value.lots
  .filter((l) => l.contractor.insurance_status === 'expired').map((l) => l.contractor.name))].join(', '))

onMounted(async () => {
  try {
    project.value = (await props.host.client.get(url)).data.project
  } catch (e) {
    error.value = readError(e).general
  }
})
async function remove() {
  project.value = (await props.host.client.delete(`${url}/lots/${removing.value.id}`)).data.project
  props.host.notify('success', props.host.t('done_removed'))
}
async function archive() {
  await props.host.client.post(`${url}/archive`)
  props.host.notify('success', props.host.t('done_archived'))
  props.host.go('projects')
}
async function restore() {
  try {
    await props.host.client.post(`${url}/restore`)
    project.value.archived = false
    props.host.notify('success', props.host.t('done_restored'))
  } catch (e) {
    props.host.notify('error', props.host.error(readError(e).general))
  }
}
</script>
