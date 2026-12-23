<template>
  <FormDialog :host="host" :title="host.t(refusing ? 'portal.refuse_title' : task ? 'portal.confirm_title' : 'portal.accept_title')" :submit-label="host.t(refusing ? 'refuse' : task ? 'done' : 'accept')" :busy="busy" :error="error" @close="$emit('close', !!error)" @submit="save">
    <p><strong>{{ document.name }}</strong>, {{ [host.t('version_number', { number: document.pending.version }).toLowerCase(), formatAmount(document.amount, document.currency, host.t('locale'))].filter(Boolean).join(', ') }}</p>
    <div class="bpr-fields">
      <div v-if="!refusing && !task" class="bpr-wide">
        <label class="bpr-check"><input v-model="read" type="checkbox" :aria-invalid="unread ? 'true' : undefined" :aria-describedby="unread ? 'bpr-unread' : undefined">{{ host.t('portal.i_accept') }}</label>
        <p v-if="unread" id="bpr-unread" class="bpr-error" role="alert">{{ host.t('portal.tick_first') }}</p>
      </div>
      <TextField v-model="comment" :host="host" type="textarea" :label="host.t(refusing ? 'portal.what_to_change' : 'comment')" :hint="refusing ? '' : host.t('optional')" :error="errors.comment" :required="refusing" wide />
    </div>
    <p class="bpr-quiet">{{ host.t('portal.what_is_kept', { company: office }) }}</p>
  </FormDialog>
</template>

<script setup>
import { ref } from 'vue'
import { formatAmount } from './documents.js'
import FormDialog from './FormDialog.vue'
import TextField from './TextField.vue'
import { useSubmit } from './useSubmit.js'

const props = defineProps({
  host: { type: Object, required: true },
  document: { type: Object, required: true },
  office: { type: String, required: true },
  url: { type: String, required: true },
  refusing: Boolean,
})
const emit = defineEmits(['close', 'saved'])
const task = props.document.pending.action === 'task'
const read = ref(false)
const unread = ref(false)
const comment = ref('')
const { busy, error, errors, submit } = useSubmit()

async function save() {
  unread.value = !props.refusing && !task && !read.value
  if (unread.value) return
  const { step, version } = props.document.pending
  let data
  if (await submit(async () => {
    ({ data } = await props.host.client.post(`${props.url}/${props.refusing ? 'refuse' : 'accept'}`, { step, version, comment: comment.value }))
  })) emit('saved', data)
}
</script>
