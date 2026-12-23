<template>
  <span class="bpr-states">
    <span class="bpr-pill bpr-wrap" :class="`bpr-${state.tone}`">{{ state.text }}</span>
    <span v-if="document.step?.late" class="bpr-pill bpr-red">{{ host.t('late', { date: formatDate(document.step.due_on, host.t('locale')) }) }}</span>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { stateOf } from './documents.js'
import { formatDate } from './shared.js'

const props = defineProps({ host: { type: Object, required: true }, document: { type: Object, required: true } })
const state = computed(() => stateOf(props.document, props.host.t))
</script>
