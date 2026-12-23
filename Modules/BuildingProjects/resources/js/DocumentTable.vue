<template>
  <table>
    <thead><tr><th>{{ host.t('document') }}</th><th v-if="withProject">{{ host.t('project') }}</th><th>{{ host.t('amount') }}</th><th>{{ host.t('progress') }}</th><th>{{ host.t('version') }}</th></tr></thead>
    <tbody>
      <tr v-for="d in documents" :key="d.id">
        <td><router-link :to="`${PAGES}/documents/${d.id}`">{{ d.name }}</router-link><small>{{ [d.type, d.contractor?.name].filter(Boolean).join(' · ') }}</small></td>
        <td v-if="withProject" :data-label="host.t('project')"><router-link :to="`${PAGES}/projects/${d.project.id}`">{{ d.project.name }}</router-link></td>
        <td v-if="d.amount !== null" :data-label="host.t('amount')">{{ formatAmount(d.amount, d.currency, host.t('locale')) }}</td><td v-else />
        <td><DocumentState :host="host" :document="d" /></td>
        <td :data-label="host.t('version')">{{ d.version }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { formatAmount } from './documents.js'
import DocumentState from './DocumentState.vue'
import { PAGES } from './shared.js'

defineProps({ host: { type: Object, required: true }, documents: { type: Array, required: true }, withProject: Boolean })
</script>
