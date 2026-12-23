<template>
  <FormDialog :host="host" :title="host.t(contractor ? 'edit_contractor' : 'new_contractor')" :submit-label="host.t('save')" :busy="busy" :ready="options !== null" :error="error" @close="$emit('close')" @submit="save">
    <div class="bpr-fields">
      <TextField v-model="form.name" :host="host" :label="host.t('name')" :error="errors.name" required wide />
      <SelectField v-model="form.type_id" :host="host" :label="host.t('type')" :options="options?.types ?? []" :error="errors.type_id" required />
      <SelectField v-model="form.trade_id" :host="host" :label="host.t('trade')" :options="options?.trades ?? []" :error="errors.trade_id" required />
      <TextField v-model="form.registration_number" :host="host" :label="host.t(siret ? 'siret' : 'registration')" :hint="siret ? host.t('siret_hint') : ''" :error="errors.registration_number" />
      <TextField v-model="form.address" :host="host" :label="host.t('address')" :error="errors.address" />
    </div>

    <h3>{{ host.t('contacts') }}</h3>
    <fieldset v-for="(c, i) in form.contacts" :key="c.key" class="bpr-contact">
      <legend>{{ i === 0 ? host.t('main_contact') : `${host.t('contact')} ${i + 1}` }}</legend>
      <div class="bpr-fields">
        <TextField v-model="c.name" :host="host" :label="host.t('name')" :error="errors[`contacts.${i}.name`]" required />
        <TextField v-model="c.role" :host="host" :label="host.t('role')" :error="errors[`contacts.${i}.role`]" />
        <TextField v-model="c.email" type="email" :host="host" :label="host.t('email')" :hint="losesAccess(c) ? host.t('access_lost') : ''" :error="errors[`contacts.${i}.email`]" />
        <TextField v-model="c.phone" type="tel" :host="host" :label="host.t('phone')" :error="errors[`contacts.${i}.phone`]" />
      </div>
      <button type="button" class="bpr-link" @click="form.contacts.splice(i, 1)">{{ host.t('remove_contact') }}</button>
    </fieldset>
    <button type="button" class="bpr-btn" @click="addContact">{{ host.t('add_contact') }}</button>

    <h3>{{ host.t('insurance') }}</h3>
    <div class="bpr-fields">
      <TextField v-model="form.insurer" :host="host" :label="host.t('insurer')" :error="errors.insurer" />
      <TextField v-model="form.insurance_policy" :host="host" :label="host.t('policy')" :error="errors.insurance_policy" />
      <TextField v-model="form.insurance_until" type="date" :host="host" :label="host.t('until')" :error="errors.insurance_until" />
      <TextField v-model="form.note" type="textarea" :host="host" :label="host.t('note')" :hint="host.t('note_hint')" :error="errors.note" wide />
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import { API, readError } from './shared.js'
import TextField from './TextField.vue'

const props = defineProps({
  host: { type: Object, required: true },
  contractor: { type: Object, default: null },
  withNewContact: Boolean,
})
const emit = defineEmits(['close', 'saved'])

let keys = 0
const blank = () => ({ key: keys++, name: '', role: '', email: '', phone: '' })
/** Their access was given to the address they had. */
const losesAccess = (contact) => Boolean(contact.access) && contact.email?.trim().toLowerCase() !== c.contacts.find((k) => k.id === contact.id)?.email?.toLowerCase()
const c = props.contractor
const form = reactive({
  name: c?.name ?? '',
  type_id: c?.type.id ?? null,
  trade_id: c?.trade.id ?? null,
  registration_number: c?.registration_number ?? '',
  address: c?.address ?? '',
  insurer: c?.insurer ?? '',
  insurance_policy: c?.insurance_policy ?? '',
  insurance_until: c?.insurance_until ?? '',
  note: c?.note ?? '',
  contacts: c ? c.contacts.map((contact) => ({ key: keys++, ...contact })) : [blank()],
})
if (props.withNewContact) form.contacts.push(blank())

const options = ref(null)
const siret = computed(() => options.value?.registration === 'siret')
const busy = ref(false)
const error = ref('')
const errors = ref({})

onMounted(async () => {
  try {
    options.value = (await props.host.client.get(`${API}/options`)).data
  } catch (e) {
    error.value = readError(e).general
  }
})

function addContact() {
  form.contacts.push(blank())
}

async function save() {
  // A contact left entirely empty is not a mistake: it is not sent.
  const sent = form.contacts.filter((k) => k.id || [k.name, k.role, k.email, k.phone].some((v) => v?.trim()))
  busy.value = true
  error.value = ''
  errors.value = {}
  const body = { ...form, contacts: sent.map(({ key, access, ...contact }) => contact) }
  try {
    const { data } = c
      ? await props.host.client.put(`${API}/contractors/${c.id}`, body)
      : await props.host.client.post(`${API}/contractors`, body)
    props.host.notify('success', props.host.t('saved'))
    emit('saved', data.contractor)
  } catch (e) {
    const { fields, general } = readError(e)
    // The server counts the contacts sent, the form those displayed.
    errors.value = Object.fromEntries(Object.entries(fields).map(([name, code]) => [
      name.replace(/^contacts\.(\d+)/, (_, i) => `contacts.${form.contacts.indexOf(sent[i])}`), code,
    ]))
    error.value = general
  } finally {
    busy.value = false
  }
}
</script>
