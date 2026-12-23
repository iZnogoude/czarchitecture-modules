<template>
  <BasePage>
    <BasePageHeader :title="host.t('documents')" />
    <p v-if="error" class="bpr-notice bpr-red" role="alert">{{ host.error(error) }}</p>
    <p v-else-if="!documents" class="bpr-quiet">{{ host.t('loading') }}</p>
    <div v-else class="bpr">
      <h2>{{ pending.length ? host.t('portal.awaited_count', { count: pending.length }) : host.t('portal.nothing_awaited') }}</h2>
      <p v-if="!pending.length" class="bpr-card bpr-pad bpr-quiet">{{ host.t('portal.nothing_help') }}</p>
      <article v-for="d in pending" :key="d.id" class="bpr-card bpr-pad bpr-awaited">
        <div>
          <h3>{{ d.name }}</h3>
          <p>{{ [d.type, d.contractor, formatAmount(d.amount, d.currency, locale)].filter(Boolean).join(' · ') }}</p>
          <p>{{ d.project }} · {{ host.t('portal.handed_over', { date: formatDate(d.pending.since, locale) }) }}<template v-if="d.pending.due_on"> · {{ host.t('portal.answer_by', { date: formatDate(d.pending.due_on, locale) }) }}</template></p>
        </div>
        <router-link class="bpr-btn bpr-primary" :to="`${home}/${d.id}`" :aria-label="`${host.t('portal.read_and_answer')} : ${d.name}`">{{ host.t('portal.read_and_answer') }}</router-link>
      </article>

      <template v-if="answered.length">
        <h2>{{ host.t('portal.your_answers') }}</h2>
        <section class="bpr-card">
          <table>
            <thead><tr><th>{{ host.t('document') }}</th><th>{{ host.t('project') }}</th><th>{{ host.t('amount') }}</th><th>{{ host.t('portal.your_answer') }}</th></tr></thead>
            <tbody>
              <tr v-for="d in answered" :key="d.id">
                <td><router-link :to="`${home}/${d.id}`">{{ d.name }}</router-link><small>{{ [d.type, d.contractor].filter(Boolean).join(' · ') }}</small></td>
                <td :data-label="host.t('project')">{{ d.project }}</td>
                <td v-if="d.amount !== null" :data-label="host.t('amount')">{{ formatAmount(d.amount, d.currency, locale) }}</td><td v-else />
                <td><span class="bpr-pill" :class="`bpr-${answerOf(d.answer).tone}`">{{ host.t(answerOf(d.answer).text) }}</span><small>{{ formatMoment(d.answer.at, locale) }}</small></td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>
    </div>
  </BasePage>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { answerOf, formatAmount } from './documents.js'
import { formatDate, formatMoment, portalApi, readError } from './shared.js'

const props = defineProps({ host: { type: Object, required: true }, company: { type: String, required: true } })
const home = `/${props.company}/customer/documents`
const locale = props.host.t('locale')
const documents = ref(null)
const error = ref('')
const pending = computed(() => documents.value.filter((d) => d.pending))
const answered = computed(() => documents.value.filter((d) => !d.pending && d.answer))

onMounted(async () => {
  try {
    documents.value = (await props.host.client.get(portalApi(props.company))).data.documents
  } catch (e) {
    error.value = readError(e).general
  }
})
</script>
