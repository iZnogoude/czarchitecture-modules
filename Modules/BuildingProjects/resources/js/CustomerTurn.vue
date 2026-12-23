<template>
  <div class="bpr-turn">
    <template v-if="turn.access === 'open'">
      <p v-if="turn.notified_at">{{ host.t('told_on', { date: formatMoment(turn.notified_at, host.t('locale')), email: turn.email }) }}</p>
      <p v-else class="bpr-error"><strong>{{ host.t(turn.failed ? 'notice_failed' : 'not_told', { email: turn.email }) }}</strong></p>
      <button type="button" class="bpr-btn" :class="{ 'bpr-primary': !turn.notified_at }" :disabled="busy" @click="$emit('notify')">{{ host.t(turn.notified_at || turn.failed ? 'send_again' : 'send_email') }}</button>
    </template>
    <template v-else>
      <p><strong>{{ host.t(`access.${turn.access}`) }}</strong></p>
      <button v-if="turn.access === 'closed'" type="button" class="bpr-btn bpr-primary" :disabled="busy" @click="$emit('open-portal')">{{ host.t('open_portal') }}</button>
      <router-link v-else-if="turn.access === 'no_email'" class="bpr-btn" :to="`/admin/customers/${customerId}/edit`">{{ host.t('edit_customer') }}</router-link>
    </template>
  </div>
</template>

<script setup>
import { formatMoment } from './shared.js'

/** Whether the customer was told that it is their turn, and what the office can do about it. */
defineProps({ host: { type: Object, required: true }, turn: { type: Object, required: true }, customerId: { type: Number, required: true }, busy: Boolean })
defineEmits(['notify', 'open-portal'])
</script>
