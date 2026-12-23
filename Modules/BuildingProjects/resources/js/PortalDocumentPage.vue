<template>
  <BasePage>
    <router-link class="bpr-back" :to="`/${company}/customer/documents`">← {{ host.t('documents') }}</router-link>
    <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="!doc" class="bpr-quiet">{{ host.t('loading') }}</p>
    <template v-else>
      <BasePageHeader :title="doc.name" />
      <div class="bpr">
        <section v-if="doc.pending" class="bpr-notice bpr-blue">
          <h2>{{ host.t('portal.your_answer_awaited') }}</h2>
          <p>{{ host.t(task ? 'portal.how_to_confirm' : 'portal.how_to_answer', { company: office }) }}</p>
          <div class="bpr-pills">
            <button type="button" class="bpr-btn bpr-primary" @click="open = 'accept'">{{ host.t(task ? 'done' : 'accept') }}</button>
            <button v-if="!task" type="button" class="bpr-btn" @click="open = 'refuse'">{{ host.t('refuse') }}</button>
          </div>
        </section>
        <div v-for="a in shownAnswers" :key="a.id" class="bpr-notice" :class="`bpr-${answerOf(a).tone}`">
          <p><strong>{{ host.t(`portal.you_${answerOf(a).key}`, { version: a.version, date: formatMoment(a.at, locale) }) }}</strong></p>
          <p v-if="!a.own">{{ host.t('portal.recorded_by_office', { company: office }) }}</p>
          <p v-if="a.comment" class="bpr-comment">{{ a.comment }}</p>
          <p v-if="a.state === 'refused' && !doc.pending">{{ host.t('portal.after_refusal', { company: office }) }}</p>
        </div>

        <div class="bpr-two">
          <section class="bpr-card bpr-pad">
            <h2>{{ host.t('version_number', { number: version.number }) }}</h2>
            <FilePreview :host="host" :base="url" :version="version" />
          </section>
          <section class="bpr-card bpr-pad">
            <h2>{{ host.t('portal.about') }}</h2>
            <dl>
              <dt>{{ host.t('project') }}</dt><dd>{{ doc.project }}</dd>
              <dt>{{ host.t('type') }}</dt><dd>{{ doc.type }}</dd>
              <template v-if="doc.contractor"><dt>{{ host.t('contractor') }}</dt><dd>{{ doc.contractor }}</dd></template>
              <template v-if="version.amount !== null"><dt>{{ host.t('amount') }}</dt><dd>{{ formatAmount(version.amount, doc.currency, locale) }}</dd></template>
              <template v-if="doc.pending"><dt>{{ host.t('portal.handed_over_on') }}</dt><dd>{{ formatDate(doc.pending.since, locale) }}</dd></template>
              <template v-if="doc.pending?.due_on"><dt>{{ host.t('portal.answer_before') }}</dt><dd>{{ formatDate(doc.pending.due_on, locale) }}</dd></template>
            </dl>
            <template v-if="doc.versions.length > 1">
              <h3>{{ host.t('versions') }}</h3>
              <div class="bpr-pills">
                <button v-for="v in doc.versions" :key="v.number" type="button" class="bpr-link" :aria-pressed="v.number === version.number" @click="chosen = v.number">{{ host.t('version_number', { number: v.number }) }}</button>
              </div>
            </template>
          </section>
        </div>
      </div>
      <PortalAnswerDialog v-if="open" :host="host" :document="doc" :office="office" :url="url" :refusing="open === 'refuse'" @close="close" @saved="saved" />
    </template>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { answerOf, formatAmount } from './documents.js'
import FilePreview from './FilePreview.vue'
import PortalAnswerDialog from './PortalAnswerDialog.vue'
import { formatDate, formatMoment, portalApi, readError } from './shared.js'

const props = defineProps({ host: { type: Object, required: true }, company: { type: String, required: true }, id: { type: String, required: true } })
const url = `${portalApi(props.company)}/${props.id}`
const locale = props.host.t('locale')
const doc = ref(null)
const office = ref('')
const error = ref('')
/** Dialog on screen: accept or refuse. */
const open = ref('')
const chosen = ref(null)
const task = computed(() => doc.value.pending?.action === 'task')
const version = computed(() => doc.value.versions.find((v) => v.number === chosen.value) ?? doc.value.versions[0])
// While an answer is awaited, a refusal of an older version stays in sight; the rest is past.
const shownAnswers = computed(() => (doc.value.pending ? doc.value.answers.filter((a) => a.state === 'refused') : doc.value.answers).slice(0, 1))

function show(data) {
  doc.value = data.document
  office.value = data.company
  chosen.value = null
}
async function load() {
  try {
    show((await props.host.client.get(url)).data)
  } catch (e) {
    error.value = readError(e).general
  }
}
/** After a refused answer (another version, already answered), the page is read again. */
function close(stale) {
  open.value = ''
  if (stale) load()
}
function saved(data) {
  open.value = ''
  show(data)
  props.host.notify('success', props.host.t('portal.thanks', { company: office.value }))
  window.scrollTo(0, 0)
}
onMounted(load)
</script>
