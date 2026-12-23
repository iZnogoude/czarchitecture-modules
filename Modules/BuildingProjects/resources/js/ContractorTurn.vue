<template>
  <div class="bpr-turn">
    <template v-if="reachable">
      <p v-if="turn.notified_at">{{ host.t('contractor_told_on', { date: formatMoment(turn.notified_at, host.t('locale')) }) }}</p>
      <p v-else class="bpr-error"><strong>{{ host.t(turn.failed ? 'contractor_notice_failed' : 'contractor_not_told') }}</strong></p>
      <button type="button" class="bpr-btn" :class="{ 'bpr-primary': !turn.notified_at }" :disabled="busy" @click="$emit('notify')">{{ host.t(turn.notified_at || turn.failed ? 'send_again' : 'send_email') }}</button>
    </template>
    <template v-else>
      <p><strong>{{ host.t(`contractor_access.${turn.access}${handedOver ? '_handover' : ''}`) }}</strong></p>
      <router-link v-if="turn.access === 'none'" class="bpr-btn" :to="`${PAGES}/contractors/${contractorId}`">{{ host.t('give_access') }}</router-link>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatMoment, PAGES } from './shared.js'

/** Whether the contractor was told, and what the office can do about it. */
const props = defineProps({ host: { type: Object, required: true }, turn: { type: Object, required: true }, contractorId: { type: Number, required: true }, handedOver: Boolean, busy: Boolean })
defineEmits(['notify'])
const reachable = computed(() => props.turn.access === 'open' || (props.handedOver && props.turn.access === 'off_project'))
</script>
