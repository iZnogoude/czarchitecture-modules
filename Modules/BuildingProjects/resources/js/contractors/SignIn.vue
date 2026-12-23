<template>
  <Door :company="company" :logo="logo" :title="host.t(`contractors_portal.${forgot ? 'forgot_title' : 'title'}`)">
    <template v-if="sent">
      <p>{{ host.t('contractors_portal.link_sent', { email }) }}</p>
      <button type="button" class="bpr-link" @click="swap(false)">{{ host.t('contractors_portal.back_to_sign_in') }}</button>
    </template>
    <form v-else novalidate @submit.prevent="send">
      <p v-if="forgot">{{ host.t('contractors_portal.forgot_help') }}</p>
      <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <Field v-slot="f" :host="host" :label="host.t('email')"><input :id="f.id" v-model="email" type="email" name="email" autocomplete="username" required></Field>
      <Field v-if="!forgot" v-slot="f" :host="host" :label="host.t('contractors_portal.password')"><input :id="f.id" v-model="password" type="password" name="password" autocomplete="current-password" required></Field>
      <button type="submit" class="bpr-btn bpr-primary" :disabled="busy || !email.trim() || (!forgot && !password)">{{ host.t(`contractors_portal.${forgot ? 'send_link' : 'sign_in'}`) }}</button>
      <button type="button" class="bpr-link" @click="swap(!forgot)">{{ host.t(`contractors_portal.${forgot ? 'back_to_sign_in' : 'forgot'}`) }}</button>
      <p v-if="!forgot" class="bpr-quiet">{{ host.t('contractors_portal.no_access', { company }) }}</p>
    </form>
  </Door>
</template>

<script setup>
import { ref } from 'vue'
import Field from '../Field.vue'
import { useSubmit } from '../useSubmit.js'
import Door from './Door.vue'

const props = defineProps({ host: { type: Object, required: true }, api: { type: String, required: true }, company: { type: String, required: true }, logo: { type: String, default: '' } })
const emit = defineEmits(['done'])
const email = ref('')
const password = ref('')
const forgot = ref(false)
const sent = ref(false)
const { busy, error, submit } = useSubmit()

function swap(to) {
  forgot.value = to
  sent.value = false
  error.value = ''
}
async function send() {
  const asked = forgot.value
  if (await submit(() => props.host.client.post(`${props.api}/${asked ? 'forgot' : 'sign-in'}`, asked ? { email: email.value } : { email: email.value, password: password.value }))) {
    if (asked) sent.value = true
    else emit('done')
  } else password.value = ''
}
</script>
