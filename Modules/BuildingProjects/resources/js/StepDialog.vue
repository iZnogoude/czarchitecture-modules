<template>
  <FormDialog :host="host" :title="host.t(step ? 'edit_step' : 'add_step')" :submit-label="host.t(step ? 'save' : 'add')" :busy="busy" :ready="types !== null" :error="error" @close="$emit('close')" @submit="save">
    <div class="bpr-fields">
      <TextField v-model="form.label" :host="host" :label="host.t('step_name')" :error="errors.label" required wide />
      <SelectField v-model="form.actor" :host="host" :label="host.t('who_acts')" :options="actors" :error="errors.actor ?? errors.actor_type_id" required />
      <SelectField v-model="form.action" :host="host" :label="host.t('what_to_do')" :options="ACTIONS.map((a) => ({ id: a, label: host.t(`actions.${a}`) }))" :error="errors.action" required />
      <p v-if="form.action === 'handover'" class="bpr-quiet bpr-wide">{{ host.t('handover_hint') }}</p>
      <TextField v-model="form.days" :host="host" :label="host.t('days')" :hint="host.t('optional')" :error="errors.days" inputmode="numeric" />
      <template v-if="openSteps">
        <SelectField v-if="!step" v-model="form.before" :host="host" :label="host.t('place')" :options="places" required />
        <TextField v-model="form.reason" :host="host" type="textarea" :label="host.t('change_reason')" :hint="host.t('change_reason_hint')" :error="errors.reason" required wide />
      </template>
    </div>
  </FormDialog>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { ACTIONS, ACTORS } from './documents.js'
import FormDialog from './FormDialog.vue'
import SelectField from './SelectField.vue'
import { API, readError } from './shared.js'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const LAST = 'last'
const props = defineProps({
  host: { type: Object, required: true },
  step: { type: Object, default: null },
  /** Steps of a document that may still change: asks for a place and a reason. Not given for a type. */
  openSteps: { type: Array, default: null },
  /** Sends the step; an error on it may be named "steps.3.label". */
  send: { type: Function, required: true },
})
const emit = defineEmits(['close'])
const s = props.step
const form = reactive({
  label: s?.label ?? '', actor: s ? (s.actor === 'type' ? `type:${s.actor_type_id}` : s.actor) : 'office', action: s?.action ?? 'decision',
  days: s?.days ? String(s.days) : '', before: LAST, reason: '',
})
const types = ref(null)
const { busy, error, errors: raw, submit } = useSubmit()
const errors = computed(() => Object.fromEntries(Object.entries(raw.value).map(([k, v]) => [k.replace(/^steps\.\d+\./, ''), v])))
const actors = computed(() => [
  ...ACTORS.map((a) => ({ id: a, label: props.host.t(`actor_choices.${a}`) })),
  ...(types.value ?? []).map((t) => ({ id: `type:${t.id}`, label: t.label })),
])
const places = computed(() => [
  ...props.openSteps.map((o) => ({ id: o.id, label: props.host.t('before', { step: o.label }) })), { id: LAST, label: props.host.t('at_the_end') },
])

onMounted(async () => {
  try {
    types.value = (await props.host.client.get(`${API}/options`)).data.types
  } catch (e) {
    error.value = readError(e).general
  }
})
async function save() {
  const [actor, typeId] = form.actor.split(':')
  const fields = { label: form.label, actor, actor_type_id: typeId ? Number(typeId) : null, action: form.action, days: form.days.trim() || null }
  if (await submit(() => props.send(fields, { before: form.before === LAST ? null : form.before, reason: form.reason }))) emit('close')
}
</script>
