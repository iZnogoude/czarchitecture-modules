<template>
  <Door :company="company" :logo="logo" :title="host.t('contractors_portal.your_access')">
    <template v-if="dead">
      <p class="bpr-notice bpr-red" role="alert">{{ host.error(dead) }}</p>
      <button type="button" class="bpr-btn" @click="$emit('back')">{{ host.t('contractors_portal.go_to_sign_in') }}</button>
    </template>
    <p v-else-if="!holder" class="bpr-quiet">{{ host.t('loading') }}</p>
    <form v-else novalidate @submit.prevent="save">
      <p>{{ host.t('contractors_portal.choose', holder) }}</p>
      <p v-if="error && error !== 'fields'" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
      <input class="bpr-hidden" type="email" name="email" autocomplete="username" :value="holder.email" readonly tabindex="-1" aria-hidden="true">
      <Field v-slot="f" :host="host" :label="host.t('contractors_portal.password')" :hint="host.t('contractors_portal.password_hint')" :error="problem || errors.password">
        <input :id="f.id" v-model="password" type="password" name="password" autocomplete="new-password" :aria-describedby="f.describedby" :aria-invalid="f.invalid">
      </Field>
      <Field v-slot="f" :host="host" :label="host.t('contractors_portal.once_more')" :error="different ? 'password_different' : ''">
        <input :id="f.id" v-model="again" type="password" name="password-again" autocomplete="new-password" :aria-describedby="f.describedby" :aria-invalid="f.invalid">
      </Field>
      <button type="submit" class="bpr-btn bpr-primary" :disabled="busy">{{ host.t('contractors_portal.save_and_enter') }}</button>
    </form>
  </Door>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Field from '../Field.vue'
import { readError } from '../shared.js'
import { useSubmit } from '../useSubmit.js'
import Door from './Door.vue'

const props = defineProps({ host: { type: Object, required: true }, api: { type: String, required: true }, company: { type: String, required: true }, logo: { type: String, default: '' } })
const emit = defineEmits(['done', 'back'])
const token = window.location.hash.slice(1)
const holder = ref(null)
const dead = ref('')
const password = ref('')
const again = ref('')
const problem = ref('')
const different = ref(false)
const { busy, error, errors, submit } = useSubmit()

onMounted(async () => {
  try {
    holder.value = (await props.host.client.post(`${props.api}/link`, { token })).data
  } catch (e) {
    dead.value = readError(e).general
  }
})
async function save() {
  problem.value = password.value ? '' : 'required'
  different.value = !problem.value && password.value !== again.value
  if (problem.value || different.value) return
  if (await submit(() => props.host.client.post(`${props.api}/password`, { token, password: password.value }))) emit('done')
  else if (error.value === 'dead_link') dead.value = error.value
}
</script>
