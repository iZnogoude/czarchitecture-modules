<template>
  <a class="bpr-back" :href="base" @click.prevent="host.go('')">← {{ host.t('documents') }}</a>
  <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
  <p v-else-if="!doc" class="bpr-quiet">{{ host.t('loading') }}</p>
  <template v-else>
    <div class="bpr-head"><div><h1>{{ doc.name }}</h1><span class="bpr-pill bpr-wrap" :class="`bpr-${state.tone}`">{{ state.text }}</span></div></div>

    <section v-if="doc.pending" class="bpr-notice bpr-blue">
      <template v-if="doc.pending.action === 'deposit'">
        <h2>{{ host.t(doc.pending.request ? 'contractors_portal.correct_title' : 'contractors_portal.deposit_title') }}</h2>
        <p v-if="doc.pending.request" class="bpr-comment">{{ doc.pending.request }}</p>
        <div class="bpr-pills"><button type="button" class="bpr-btn bpr-primary" @click="open = 'version'">{{ host.t('add_new_version') }}</button></div>
      </template>
      <template v-else>
        <h2>{{ host.t('portal.your_answer_awaited') }}</h2>
        <p>{{ host.t(task ? 'portal.how_to_confirm' : 'portal.how_to_answer', { company }) }}</p>
        <div class="bpr-pills">
          <button type="button" class="bpr-btn bpr-primary" @click="open = 'accept'">{{ host.t(task ? 'done' : 'accept') }}</button>
          <button v-if="!task" type="button" class="bpr-btn" @click="open = 'refuse'">{{ host.t('refuse') }}</button>
        </div>
      </template>
    </section>
    <div v-else-if="doc.state === 'handed_over'" class="bpr-notice bpr-green">
      <p><strong>{{ host.t('contractors_portal.handed_over', { label: doc.handover.label, version: doc.handover.version, date: moment(doc.handover.at) }) }}</strong></p>
      <p v-if="doc.handover.comment" class="bpr-comment">{{ doc.handover.comment }}</p>
    </div>
    <div v-else-if="doc.state === 'dropped'" class="bpr-notice bpr-grey">
      <p><strong>{{ host.t('contractors_portal.dropped') }}</strong></p>
      <p v-if="doc.closing_note" class="bpr-comment">{{ doc.closing_note }}</p>
    </div>
    <p v-else-if="state.tone === 'blue'" class="bpr-notice bpr-blue">{{ host.t('contractors_portal.nothing_here', { company }) }}</p>
    <div v-for="a in doc.answers" :key="a.id" class="bpr-notice" :class="`bpr-${answerOf(a).tone}`">
      <p><strong>{{ host.t(`portal.you_${answerOf(a).key}`, { version: a.version, date: moment(a.at) }) }}</strong></p>
      <p v-if="!a.own">{{ host.t('portal.recorded_by_office', { company }) }}</p>
      <p v-if="a.comment" class="bpr-comment">{{ a.comment }}</p>
    </div>

    <div class="bpr-two">
      <section v-if="version" class="bpr-card bpr-pad">
        <h2>{{ host.t('version_number', { number: version.number }) }}</h2>
        <FilePreview :host="host" :base="url" :version="version" />
        <p v-if="doc.versions.length > 1" class="bpr-pills">
          <button v-for="v in doc.versions" :key="v.number" type="button" class="bpr-link" :aria-pressed="v.number === version.number" @click="chosen = v.number">{{ host.t('version_number', { number: v.number }) }}</button>
        </p>
      </section>
      <section class="bpr-card bpr-pad">
        <h2>{{ host.t('portal.about') }}</h2>
        <dl>
          <dt>{{ host.t('project') }}</dt><dd>{{ doc.project }}</dd>
          <template v-if="doc.lots.length"><dt>{{ host.t('contractors_portal.your_lot') }}</dt><dd>{{ doc.lots.join(', ') }}</dd></template>
          <dt>{{ host.t('type') }}</dt><dd>{{ doc.type }}</dd>
          <template v-if="version && version.amount !== null"><dt>{{ host.t('amount') }}</dt><dd>{{ formatAmount(version.amount, doc.currency, host.t('locale')) }}</dd></template>
          <template v-if="version"><dt>{{ host.t('file') }}</dt><dd>{{ version.file_name }}</dd><dt>{{ host.t('contractors_portal.added_on') }}</dt><dd>{{ moment(version.at) }}</dd></template>
        </dl>
      </section>
    </div>

    <Deposit v-if="open === 'version'" :host="host" :url="`${url}/versions`" :document="doc" :company="company" :max="max" @close="close" @saved="show" />
    <PortalAnswerDialog v-if="open === 'accept' || open === 'refuse'" :host="host" :document="doc" :office="company" :url="url" :refusing="open === 'refuse'" @close="close" @saved="answered" />
  </template>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { answerOf, formatAmount } from '../documents.js'
import FilePreview from '../FilePreview.vue'
import PortalAnswerDialog from '../PortalAnswerDialog.vue'
import { formatMoment, readError } from '../shared.js'
import { stateOf } from './client.js'
import Deposit from './Deposit.vue'

const props = defineProps({
  host: { type: Object, required: true }, api: { type: String, required: true }, base: { type: String, required: true },
  company: { type: String, required: true }, id: { type: Number, required: true }, max: { type: Number, required: true },
})
const emit = defineEmits(['changed'])
const url = `${props.api}/documents/${props.id}`
const doc = ref(null)
const error = ref('')
const open = ref('')
const chosen = ref(null)
const version = computed(() => doc.value.versions.find((v) => v.number === chosen.value) ?? doc.value.versions[0])
const task = computed(() => doc.value.pending?.action === 'task')
const state = computed(() => stateOf(doc.value, props.host.t, props.company))
const moment = (iso) => formatMoment(iso, props.host.t('locale'))

async function load() {
  try {
    doc.value = (await props.host.client.get(url)).data.document
  } catch (e) {
    error.value = readError(e).general
  }
}
/** After an error, what is on screen may be out of date. */
function close(failed) {
  open.value = ''
  if (failed) load()
}
function show(document) {
  doc.value = document
  chosen.value = null
  open.value = ''
  emit('changed')
}
function answered({ document }) {
  show(document)
  props.host.notify('success', props.host.t('portal.thanks', { company: props.company }))
}
onMounted(load)
</script>
