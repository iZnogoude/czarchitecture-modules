<template>
  <div class="bpr-head">
    <div><h1>{{ host.t('documents') }}</h1><p class="bpr-quiet">{{ host.t('contractors_portal.help') }}</p></div>
    <button v-if="home.projects.length && home.types.length" type="button" class="bpr-btn bpr-primary" @click="adding = true">{{ host.t('add_document') }}</button>
  </div>

  <section>
    <h2>{{ todo.length ? host.t('contractors_portal.todo', { count: todo.length }) : host.t('contractors_portal.nothing_todo') }}</h2>
    <p v-if="!todo.length" class="bpr-card bpr-empty">{{ host.t('contractors_portal.nothing_help', { company }) }}</p>
    <article v-for="d in todo" :key="d.id" class="bpr-card bpr-pad bpr-awaited">
      <div>
        <h3>{{ d.name }}</h3>
        <span class="bpr-pill bpr-wrap" :class="`bpr-${state(d).tone}`">{{ state(d).text }}</span>
        <p>{{ [place(d), money(d), d.pending.due_on && host.t('due_on', { date: formatDate(d.pending.due_on, host.t('locale')) })].filter(Boolean).join(' · ') }}</p>
      </div>
      <a class="bpr-btn bpr-primary" :href="`${base}/documents/${d.id}`" @click.prevent="host.go(`documents/${d.id}`)">{{ host.t(d.pending.action === 'deposit' ? 'contractors_portal.see_request' : 'portal.read_and_answer') }}</a>
    </article>
  </section>

  <section class="bpr-card">
    <div class="bpr-card-head"><h2>{{ host.t('contractors_portal.your_documents') }}</h2></div>
    <p v-if="!others.length" class="bpr-empty">{{ host.t('no_document.project') }}</p>
    <table v-else>
      <thead><tr><th>{{ host.t('document') }}</th><th>{{ host.t('project') }}</th><th>{{ host.t('amount') }}</th><th>{{ host.t('contractors_portal.state') }}</th></tr></thead>
      <tbody>
        <tr v-for="d in others" :key="d.id">
          <td><a :href="`${base}/documents/${d.id}`" @click.prevent="host.go(`documents/${d.id}`)">{{ d.name }}</a><small>{{ [d.type, d.version && host.t('version_number', { number: d.version }).toLowerCase()].filter(Boolean).join(', ') }}</small></td>
          <td :data-label="host.t('project')">{{ d.project }}<small>{{ d.lots.join(', ') }}</small></td>
          <td :data-label="d.amount === null ? undefined : host.t('amount')">{{ money(d) }}</td>
          <td :data-label="host.t('contractors_portal.state')"><span class="bpr-pill bpr-wrap" :class="`bpr-${state(d).tone}`">{{ state(d).text }}</span></td>
        </tr>
      </tbody>
    </table>
  </section>

  <section class="bpr-card">
    <div class="bpr-card-head"><h2>{{ host.t('contractors_portal.your_projects') }}</h2></div>
    <p v-if="!home.projects.length" class="bpr-empty">{{ host.t('contractors_portal.no_project', { company }) }}</p>
    <table v-else>
      <thead><tr><th>{{ host.t('project') }}</th><th>{{ host.t('address') }}</th><th>{{ host.t('contractors_portal.your_lot') }}</th></tr></thead>
      <tbody><tr v-for="p in home.projects" :key="p.id"><td>{{ p.name }}</td><td :data-label="p.address ? host.t('address') : undefined">{{ p.address }}</td><td :data-label="host.t('contractors_portal.your_lot')">{{ p.lots.join(', ') }}</td></tr></tbody>
    </table>
  </section>

  <Deposit v-if="adding" :host="host" :url="`${api}/documents`" :projects="home.projects" :types="home.types" :max="home.max_file_mb" :company="company" @close="adding = false" @saved="(d) => { adding = false; $emit('added', d) }" />
</template>

<script setup>
import { computed, ref } from 'vue'
import { formatAmount } from '../documents.js'
import { formatDate } from '../shared.js'
import { stateOf } from './client.js'
import Deposit from './Deposit.vue'

const props = defineProps({ host: { type: Object, required: true }, api: { type: String, required: true }, base: { type: String, required: true }, company: { type: String, required: true }, home: { type: Object, required: true } })
defineEmits(['added'])
const adding = ref(false)
const todo = computed(() => props.home.documents.filter((d) => d.pending))
const others = computed(() => props.home.documents.filter((d) => !d.pending))
const state = (d) => stateOf(d, props.host.t, props.company)
const money = (d) => formatAmount(d.amount, d.currency, props.host.t('locale'))
const place = (d) => [d.project, ...d.lots].join(', ')
</script>
