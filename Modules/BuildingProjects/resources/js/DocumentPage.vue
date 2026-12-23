<template>
  <BasePage>
    <router-link class="bpr-back" :to="doc ? `${PAGES}/projects/${doc.project.id}` : `${PAGES}/documents`">← {{ doc ? doc.project.name : host.t('documents') }}</router-link>
    <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="!doc" class="bpr-quiet">{{ host.t('loading') }}</p>
    <template v-else>
      <BasePageHeader :title="doc.name">
        <div class="bpr-pills"><DocumentState :host="host" :document="doc" /></div>
        <template v-if="!frozen && doc.state !== 'refused'" #actions>
          <button type="button" class="bpr-btn" @click="open = 'drop'">{{ host.t('drop') }}</button>
          <button v-if="current?.action !== 'deposit'" type="button" class="bpr-btn" @click="open = 'version'">{{ host.t('new_version') }}</button>
        </template>
      </BasePageHeader>

      <div class="bpr">
        <p v-if="doc.project.archived" class="bpr-notice bpr-grey">{{ host.t('errors.project_archived') }}</p>
        <div v-else-if="doc.state === 'refused'" class="bpr-notice bpr-red">
          <p><strong>{{ host.t('refused_question') }}</strong></p>
          <div class="bpr-pills">
            <button type="button" class="bpr-btn bpr-primary" :disabled="busy" @click="fromContractor ? open = 'ask' : act('restart')">{{ host.t('ask_new_version') }}</button>
            <button type="button" class="bpr-btn" :disabled="busy" @click="open = 'drop'">{{ host.t('drop') }}</button>
          </div>
        </div>

        <div class="bpr-two">
          <div>
            <section v-if="doc.steps.length" class="bpr-card">
              <div class="bpr-card-head">
                <h2>{{ host.t('circuit') }}</h2>
                <button v-if="editable" type="button" class="bpr-btn" @click="edit(null)">{{ host.t('add_step') }}</button>
              </div>
              <template v-for="group in groups" :key="group.round">
                <h3 v-if="group.round > 1" class="bpr-round">{{ host.t('round', { number: group.round }) }}</h3>
                <ol class="bpr-steps">
                  <li v-for="s in group.steps" :key="s.id" :class="`bpr-is-${s.state}`" :aria-current="s.state === 'current' ? 'step' : undefined">
                    <span class="bpr-dot" aria-hidden="true">{{ MARKS[s.state] ?? s.number }}</span>
                    <div>
                      <strong>{{ s.label }}</strong>
                      <small>{{ line(s) }}</small>
                      <p v-if="s.request" class="bpr-comment">{{ s.request }}</p>
                      <p v-if="s.comment" class="bpr-comment">{{ s.comment }}</p>
                      <button v-if="s.proof_name" type="button" class="bpr-link" @click="openProof(s)">{{ host.t('see_proof') }}</button>
                      <CustomerTurn v-if="s.state === 'current' && !frozen && doc.customer_turn" :host="host" :turn="doc.customer_turn" :customer-id="doc.project.customer_id" :busy="busy" @notify="act('notify', 'email_sent')" @open-portal="open = 'portal'" />
                      <ContractorTurn v-if="doc.contractor_turn?.step === s.id" :host="host" :turn="doc.contractor_turn" :contractor-id="doc.contractor.id" :handed-over="s.action === 'handover'" :busy="busy" @notify="act('notify', 'email_sent')" />
                      <div v-if="s.state === 'current' && !frozen && !doc.customer_turn" class="bpr-pills">
                        <button v-if="s.action === 'deposit'" type="button" class="bpr-btn" :class="{ 'bpr-primary': !theirs(s) }" @click="open = 'version'">{{ host.t(theirs(s) ? 'add_for_them' : 'add_new_version') }}</button>
                        <button v-else-if="s.action === 'handover'" type="button" class="bpr-btn bpr-primary" @click="open = 'handover'">{{ host.t('hand_over') }}</button>
                        <p v-else-if="theirs(s)" class="bpr-quiet">{{ host.t('answers_in_portal') }}</p>
                        <button v-else-if="s.action === 'task'" type="button" class="bpr-btn bpr-primary" :disabled="busy" @click="act(`steps/${s.id}/accept`)">{{ host.t('done') }}</button>
                        <template v-else>
                          <button type="button" class="bpr-btn bpr-primary" @click="open = 'accept'">{{ host.t(s.actor === 'office' ? 'accept' : 'record_approval') }}</button>
                          <button v-if="s.actor === 'office' && fromContractor" type="button" class="bpr-btn" @click="open = 'ask'">{{ host.t('ask_new_version') }}</button>
                          <button v-else type="button" class="bpr-btn" @click="open = 'refuse'">{{ host.t(s.actor === 'office' ? 'refuse' : 'record_refusal') }}</button>
                        </template>
                      </div>
                    </div>
                    <div v-if="editable && isOpen(s)" class="bpr-tools-inline">
                      <button type="button" class="bpr-link" :aria-label="`${host.t('edit')} : ${s.label}`" @click="edit(s)">{{ host.t('edit') }}</button>
                      <button type="button" class="bpr-link" :aria-label="host.t('remove_named', { name: s.label })" @click="step = s; open = 'remove'">{{ host.t('remove') }}</button>
                    </div>
                  </li>
                </ol>
              </template>
            </section>
            <p v-else class="bpr-card bpr-pad bpr-quiet">{{ host.t('filed_help') }}</p>

            <details class="bpr-card">
              <summary>{{ host.t('history', { count: doc.events.length }) }}</summary>
              <ul class="bpr-history">
                <li v-for="e in doc.events" :key="e.id"><small>{{ formatMoment(e.at, host.t('locale')) }}, {{ e.user_name }}</small>{{ sentence(e, host.t, doc) }}</li>
              </ul>
            </details>
          </div>

          <div>
            <section class="bpr-card bpr-pad">
              <h2>{{ version.file_name }}</h2>
              <FilePreview :host="host" :base="url" :version="version" />
              <dl>
                <dt>{{ host.t('type') }}</dt><dd>{{ doc.type }}</dd>
                <template v-if="doc.contractor"><dt>{{ host.t('contractor') }}</dt><dd><router-link :to="`${PAGES}/contractors/${doc.contractor.id}`">{{ doc.contractor.name }}</router-link></dd></template>
                <template v-if="version.amount !== null"><dt>{{ host.t('amount') }}</dt><dd>{{ formatAmount(version.amount, doc.currency, host.t('locale')) }}</dd></template>
                <dt>{{ host.t('customer') }}</dt><dd>{{ doc.project.customer }}</dd>
              </dl>
            </section>
            <section class="bpr-card">
              <div class="bpr-card-head"><h2>{{ host.t('versions') }}</h2></div>
              <ul class="bpr-history">
                <li v-for="v in doc.versions" :key="v.number">
                  <button type="button" class="bpr-link" :aria-pressed="v.number === version.number" @click="chosen = v.number">{{ host.t('version_number', { number: v.number }) }}</button>
                  <strong v-if="v.number === version.number"> · {{ host.t('shown') }}</strong>
                  <small>{{ v.file_name }}, {{ formatMoment(v.at, host.t('locale')) }}, {{ v.user_name }}</small>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>

      <VersionDialog v-if="open === 'version'" :host="host" :document="doc" @close="open = ''" @saved="(d) => show(d)" />
      <AnswerDialog v-if="open === 'accept' || open === 'refuse'" :host="host" :document="doc" :step="current" :refusing="open === 'refuse'" @close="open = ''" @saved="(d) => show(d)" />
      <StepDialog v-if="open === 'step'" :host="host" :step="step" :open-steps="doc.steps.filter(isOpen)" :send="sendStep" @close="open = ''" />
      <ConfirmDialog v-if="open === 'remove'" :host="host" :title="host.t('remove_step')" :text="host.t('confirm_remove_step', { step: step.label })" :submit-label="host.t('remove')" with-reason :action="removeStep" @close="open = ''" />
      <ConfirmDialog v-if="open === 'portal'" :host="host" :title="host.t('open_portal_title')" :text="host.t('open_portal_text', { name: doc.project.customer, email: doc.customer_turn.email })" :submit-label="host.t('open_portal')" :action="openPortal" @close="open = ''" />
      <MessageDialog v-if="open === 'ask'" :host="host" :title="host.t('ask_new_version')" :text="doc.contractor_access === 'open' ? '' : host.t('contractor_access.none')" :submit-label="host.t(doc.contractor_access === 'open' ? 'ask_and_tell' : 'ask_new_version')" :label="host.t('message_for', { name: doc.contractor.name })" :hint="host.t(refusal ? 'message_from_refusal' : 'message_read')" :start="refusal" required :action="ask" @close="open = ''" />
      <MessageDialog v-if="open === 'handover'" :host="host" :title="current.label" :text="host.t(doc.contractor_access === 'none' ? 'hand_over_alone' : 'hand_over_text', { name: doc.name, version: doc.version, contractor: doc.contractor.name })" :submit-label="host.t('hand_over')" :label="host.t('hand_over_terms')" :hint="host.t('hand_over_terms_hint')" field="comment" :action="handOver" @close="open = ''" />
      <MessageDialog v-if="open === 'drop' && doc.contractor_sees && doc.contractor_access !== 'none'" :host="host" :title="host.t('drop')" :text="host.t('confirm_drop', { name: doc.name })" :submit-label="host.t('drop')" :choice="host.t('tell_contractor', { name: doc.contractor.name })" :label="host.t('message_for', { name: doc.contractor.name })" :hint="host.t('optional')" :action="drop" @close="open = ''" />
      <ConfirmDialog v-else-if="open === 'drop'" :host="host" :title="host.t('drop')" :text="host.t('confirm_drop', { name: doc.name })" :submit-label="host.t('drop')" :action="drop" @close="open = ''" />
    </template>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import AnswerDialog from './AnswerDialog.vue'
import ConfirmDialog from './ConfirmDialog.vue'
import { formatAmount, rounds, sentence, who } from './documents.js'
import ContractorTurn from './ContractorTurn.vue'
import CustomerTurn from './CustomerTurn.vue'
import DocumentState from './DocumentState.vue'
import FilePreview from './FilePreview.vue'
import MessageDialog from './MessageDialog.vue'
import { API, formatDate, formatMoment, PAGES, readError } from './shared.js'
import StepDialog from './StepDialog.vue'
import VersionDialog from './VersionDialog.vue'

const MARKS = { done: '✓', refused: '×', replaced: '–', skipped: '–' }
const props = defineProps({ host: { type: Object, required: true }, id: { type: [String, Number], required: true } })
const url = `${API}/documents/${props.id}`
const doc = ref(null)
const error = ref('')
const busy = ref(false)
/** Dialog on screen: version, accept, refuse, ask, handover, portal, step, remove, drop. */
const open = ref('')
const step = ref(null)
const chosen = ref(null)
const version = computed(() => doc.value.versions.find((v) => v.number === chosen.value) ?? doc.value.versions[0])
const current = computed(() => doc.value.steps.find((s) => s.state === 'current'))
const groups = computed(() => rounds(doc.value.steps))
const frozen = computed(() => doc.value.project.archived || ['done', 'dropped'].includes(doc.value.state))
const editable = computed(() => !frozen.value && doc.value.state === 'running')
/** The round starts with a deposit of the contractor: a new version is asked of them. */
const fromContractor = computed(() => {
  const round = Math.max(...doc.value.steps.map((s) => s.round))
  const first = doc.value.steps.find((s) => s.round === round)
  return first?.actor === 'contractor' && first.action === 'deposit'
})
const refusal = computed(() => (doc.value.state === 'refused' ? doc.value.steps.findLast((s) => s.state === 'refused')?.comment ?? '' : ''))
/** The contractor does it themselves, in their portal. */
const theirs = (s) => s.actor === 'contractor' && doc.value.contractor_access === 'open'
const isOpen = (s) => ['waiting', 'current'].includes(s.state)

/** Who acts, and when: decided, due, or replaced. */
function line(s) {
  const { t } = props.host
  // The customer of the project may have changed since: the answer keeps the name it was given under.
  const facts = [s.channel === 'portal' ? s.decided_by : who(s, t, doc.value)]
  const at = formatMoment(s.at, t('locale'))
  if (s.state === 'done') facts.push(t('done_on', { date: at, version: s.version }))
  if (s.state === 'refused') facts.push(t('refused_on', { date: at, version: s.version }))
  if (s.channel === 'portal') facts.push(t('in_portal'))
  else if (s.channel) facts.push(t('recorded_by', { name: s.decided_by, channel: t(`channels.${s.channel}`).toLowerCase() }))
  else if (s.decided_by) facts.push(s.decided_by)
  if (s.state === 'replaced') facts.push(t('replaced'))
  if (s.state === 'skipped') facts.push(t('skipped'))
  if (s.due_on) facts.push(t('due_on', { date: formatDate(s.due_on, t('locale')) }))
  else if (s.days && s.state === 'waiting') facts.push(t('within', { days: s.days }))
  return facts.join(' · ')
}
/** An email that could not leave is said by the page itself, not by a "saved". */
function show(document, message = 'saved') {
  doc.value = document
  chosen.value = null
  open.value = ''
  if (document.customer_turn?.failed) props.host.notify('error', props.host.t('notice_failed', { email: document.customer_turn.email }))
  else if (document.contractor_turn?.failed) props.host.notify('error', props.host.t('contractor_notice_failed'))
  else props.host.notify('success', props.host.t(message))
}
/** For buttons without a dialog; a conflict means someone acted meanwhile, so the page is read again. */
async function act(path, message) {
  busy.value = true
  try {
    show((await props.host.client.post(`${url}/${path}`)).data.document, message)
  } catch (e) {
    props.host.notify('error', props.host.error(readError(e).general))
    if (e?.response?.status === 409) await load()
  } finally {
    busy.value = false
  }
}
function edit(s) {
  step.value = s
  open.value = 'step'
}
async function sendStep(fields, { before, reason }) {
  const { data } = step.value
    ? await props.host.client.put(`${url}/steps/${step.value.id}`, { ...fields, reason })
    : await props.host.client.post(`${url}/steps`, { ...fields, before, reason })
  show(data.document)
}
const removeStep = async (reason) => show((await props.host.client.delete(`${url}/steps/${step.value.id}`, { data: { reason } })).data.document)
const openPortal = async () => show((await props.host.client.post(`${url}/portal`)).data.document, 'portal_opened')
const drop = async (fields) => show((await props.host.client.post(`${url}/drop`, typeof fields === 'object' ? fields : {})).data.document)
const ask = async (fields) => show((await props.host.client.post(`${url}/restart`, fields)).data.document)
const handOver = async (fields) => show((await props.host.client.post(`${url}/steps/${current.value.id}/accept`, fields)).data.document)

async function openProof(s) {
  try {
    const { data } = await props.host.client.get(`${url}/steps/${s.id}/proof`, { responseType: 'blob' })
    const link = URL.createObjectURL(data)
    Object.assign(document.createElement('a'), { href: link, download: s.proof_name }).click()
    setTimeout(() => URL.revokeObjectURL(link), 10000)
  } catch (e) {
    props.host.notify('error', props.host.error(readError(e).general))
  }
}
async function load() {
  try {
    doc.value = (await props.host.client.get(url)).data.document
  } catch (e) {
    error.value = readError(e).general
  }
}
onMounted(load)
</script>
