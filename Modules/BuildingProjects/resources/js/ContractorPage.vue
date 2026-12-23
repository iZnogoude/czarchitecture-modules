<template>
  <BasePage>
    <router-link class="bpr-back" :to="`${PAGES}/contractors`">← {{ host.t('back_contractors') }}</router-link>
    <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="!contractor" class="bpr-quiet">{{ host.t('loading') }}</p>
    <template v-else>
      <BasePageHeader :title="contractor.name">
        <div class="bpr-pills"><span class="bpr-quiet">{{ contractor.type.label }} · {{ contractor.trade.label }}</span><span v-if="contractor.archived" class="bpr-pill bpr-grey">{{ host.t('archived') }}</span></div>
        <template #actions>
          <button v-if="contractor.archived" type="button" class="bpr-btn" @click="restore">{{ host.t('restore') }}</button>
          <template v-else>
            <button type="button" class="bpr-btn" @click="archiving = true">{{ host.t('archive') }}</button>
            <button type="button" class="bpr-btn bpr-primary" @click="editing = 'all'">{{ host.t('edit') }}</button>
          </template>
        </template>
      </BasePageHeader>

      <div class="bpr">
        <p v-if="alert" class="bpr-notice" :class="contractor.insurance_status === 'expired' ? 'bpr-red' : 'bpr-amber'">{{ host.t(alert, { date: until }) }}</p>
        <div class="bpr-two">
          <div>
            <section class="bpr-card">
              <div class="bpr-card-head">
                <h2>{{ host.t('contacts') }}</h2>
                <button v-if="!contractor.archived" type="button" class="bpr-btn" @click="editing = 'contact'">{{ host.t('add_contact') }}</button>
              </div>
              <p v-if="contractor.contacts.length === 0" class="bpr-empty">{{ host.t('to_fill') }}</p>
              <table v-else>
                <thead><tr><th>{{ host.t('name') }}</th><th>{{ host.t('email') }}</th><th>{{ host.t('phone') }}</th><th>{{ host.t('access_title') }}</th></tr></thead>
                <tbody>
                  <tr v-for="(c, i) in contractor.contacts" :key="c.id">
                    <td><strong>{{ c.name }}</strong><small>{{ [c.role, i === 0 && host.t('main_contact')].filter(Boolean).join(' · ') }}</small></td>
                    <td><a v-if="c.email" :href="`mailto:${c.email}`">{{ c.email }}</a></td>
                    <td><a v-if="c.phone" :href="`tel:${c.phone.replace(/\s/g, '')}`">{{ c.phone }}</a></td>
                    <td :data-label="host.t('access_title')"><ContactAccess :host="host" :contact="c" :frozen="contractor.archived" @give="contact = c; asking = 'give'" @cut="contact = c; asking = 'cut'" /></td>
                  </tr>
                </tbody>
              </table>
              <p v-if="contractor.contacts.length" class="bpr-empty">{{ host.t('access_help') }}</p>
            </section>
            <section class="bpr-card">
              <div class="bpr-card-head"><h2>{{ host.t('projects') }}</h2></div>
              <p v-if="contractor.lots.length === 0" class="bpr-empty">{{ host.t('none_project') }}</p>
              <table v-else>
                <thead><tr><th>{{ host.t('project') }}</th><th>{{ host.t('lot') }}</th><th>{{ host.t('phase') }}</th></tr></thead>
                <tbody>
                  <tr v-for="l in contractor.lots" :key="l.id">
                    <td><router-link :to="`${PAGES}/projects/${l.project.id}`">{{ l.project.name }}</router-link><small>{{ l.project.customer_name }}</small></td>
                    <td :data-label="host.t('lot')">{{ l.label }}</td>
                    <td :data-label="host.t('phase')"><StatePill :host="host" kind="phases" :value="l.project.phase" /></td>
                  </tr>
                </tbody>
              </table>
            </section>
          </div>
          <div>
            <section class="bpr-card bpr-pad">
              <h2>{{ host.t('insurance') }}</h2>
              <p><StatePill :host="host" kind="insurance_states" :value="contractor.insurance_status" /></p>
              <dl>
                <dt>{{ host.t('insurer') }}</dt><dd>{{ contractor.insurer || host.t('to_fill') }}</dd>
                <dt>{{ host.t('policy') }}</dt><dd>{{ contractor.insurance_policy || host.t('to_fill') }}</dd>
                <dt>{{ host.t('until') }}</dt><dd>{{ until || host.t('to_fill') }}</dd>
              </dl>
            </section>
            <section class="bpr-card bpr-pad">
              <h2>{{ host.t('details') }}</h2>
              <dl>
                <dt>{{ host.t(siret ? 'siret' : 'registration') }}</dt><dd>{{ contractor.registration_number || host.t('to_fill') }}</dd>
                <dt>{{ host.t('address') }}</dt><dd>{{ contractor.address || host.t('to_fill') }}</dd>
              </dl>
              <template v-if="contractor.note"><h3>{{ host.t('note') }}</h3><p class="bpr-note">{{ contractor.note }}</p></template>
            </section>
          </div>
        </div>
      </div>

      <ContractorForm v-if="editing" :host="host" :contractor="contractor" :with-new-contact="editing === 'contact'" @close="editing = ''" @saved="(c) => { contractor = c; editing = '' }" />
      <ConfirmDialog v-if="asking === 'give'" :host="host" :title="host.t('give_access')" :text="host.t('give_access_text', { name: contact.name, email: contact.email, contractor: contractor.name })" :submit-label="host.t('send_invitation')" :action="giveAccess" @close="asking = ''" />
      <ConfirmDialog v-if="asking === 'cut'" :host="host" :title="host.t('cut_access')" :text="host.t('cut_access_text', { name: contact.name })" :submit-label="host.t('cut_access')" :action="cutAccess" @close="asking = ''" />
      <ConfirmDialog v-if="archiving" :host="host" :title="host.t('archive')" :text="host.t('confirm_archive_contractor', { name: contractor.name })" :submit-label="host.t('archive')" :action="archive" @close="archiving = false" />
    </template>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ConfirmDialog from './ConfirmDialog.vue'
import ContactAccess from './ContactAccess.vue'
import ContractorForm from './ContractorForm.vue'
import { API, formatDate, PAGES, readError } from './shared.js'
import StatePill from './StatePill.vue'

const props = defineProps({ host: { type: Object, required: true }, id: { type: [String, Number], required: true } })
const contractor = ref(null)
const siret = ref(false)
const error = ref('')
const editing = ref('')
const archiving = ref(false)
/** Access of a contact: give or cut. */
const asking = ref('')
const contact = ref(null)
const url = `${API}/contractors/${props.id}`
const until = computed(() => formatDate(contractor.value.insurance_until, props.host.t('locale')))
const alert = computed(() => ({ expired: 'insurance_expired', expiring: 'insurance_expiring' })[contractor.value.insurance_status])

onMounted(async () => {
  try {
    const [record, options] = await Promise.all([props.host.client.get(url), props.host.client.get(`${API}/options`)])
    siret.value = options.data.registration === 'siret'
    contractor.value = record.data.contractor
  } catch (e) {
    error.value = readError(e).general
  }
})
async function archive() {
  await props.host.client.post(`${url}/archive`)
  props.host.notify('success', props.host.t('done_archived'))
  props.host.go('contractors')
}
const accessUrl = () => `${url}/contacts/${contact.value.id}/access`
async function giveAccess() {
  contractor.value = (await props.host.client.post(accessUrl())).data.contractor
  props.host.notify('success', props.host.t('invitation_sent'))
}
async function cutAccess() {
  contractor.value = (await props.host.client.delete(accessUrl())).data.contractor
  props.host.notify('success', props.host.t('access_cut'))
}
async function restore() {
  try {
    await props.host.client.post(`${url}/restore`)
    contractor.value.archived = false
    props.host.notify('success', props.host.t('done_restored'))
  } catch (e) {
    props.host.notify('error', props.host.error(readError(e).general))
  }
}
</script>
