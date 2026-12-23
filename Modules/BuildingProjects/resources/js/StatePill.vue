<template>
  <span class="bpr-pill" :class="`bpr-${TONES[kind][value]}`">{{ host.t(`${kind}.${value}`) }}</span>
</template>

<script setup>
const TONES = {
  phases: { design: 'grey', tender: 'blue', works: 'amber', handover: 'blue', closed: 'green' },
  insurance_states: { missing: 'grey', expired: 'red', expiring: 'amber', valid: 'green' },
}
defineProps({ host: { type: Object, required: true }, kind: { type: String, required: true }, value: { type: String, required: true } })
</script>
