/** Wording and colours of documents, from what the API says. */
export const ACTORS = ['office', 'customer', 'contractor']
export const ACTIONS = ['deposit', 'decision', 'task', 'handover']
export const CHANNELS = ['email', 'letter', 'phone', 'in_person']
const TONES = { refused: 'red', done: 'green', dropped: 'grey', filed: 'grey' }

/** Who acts at a step: by name when the document tells it. */
export function who(step, t, document) {
  if (step.actor === 'type') return step.actor_label ?? ''
  if (step.actor === 'customer' && document) return document.project.customer
  if (step.actor === 'contractor' && document?.contractor) return document.contractor.name
  return t(`actors.${step.actor}`)
}

/** A customer's own answer: its wording and colour. */
export function answerOf(answer) {
  const key = answer.state === 'refused' ? 'refused' : answer.action === 'task' ? 'done' : 'accepted'
  return { key, tone: key === 'refused' ? 'red' : 'green', text: `portal.${key}` }
}

export function stateOf(document, t) {
  if (document.state !== 'running' || !document.step) return { tone: TONES[document.state] ?? 'grey', text: t(`document_states.${document.state}`) }
  if (document.step.untold) return { tone: 'amber', text: t('customer_untold', { name: who(document.step, t, document) }) }
  return document.step.actor === 'office'
    ? { tone: 'amber', text: t('your_turn', { step: document.step.label }) }
    : { tone: 'blue', text: t('waiting_for', { name: who(document.step, t, document) }) }
}

/** The sentence of a history entry. */
export function sentence(event, t, document) {
  const d = event.data
  const parts = [t(`events.${event.kind}`, { step: d.step, version: d.version, file: d.file, before: d.before?.label, email: d.email })]
  if (d.channel === 'portal') parts.push(t('answered_in_portal'))
  else if (d.channel) parts.push(t('answer_received', { name: who(d, t, document), channel: t(`channels.${d.channel}`).toLowerCase() }))
  if (d.comment) parts.push(t('comment_was', { text: d.comment }))
  if (d.reason) parts.push(t('reason_was', { text: d.reason }))
  return parts.join(' ')
}

/** Steps grouped by round, each with its number in the list. */
export function rounds(steps) {
  const groups = []
  steps.forEach((step, i) => {
    if (groups.at(-1)?.round !== step.round) groups.push({ round: step.round, steps: [] })
    groups.at(-1).steps.push({ ...step, number: i + 1 })
  })
  return groups
}

/** What a member typed ("18 400,50") as the API reads it ("18400.50"); empty: no amount. */
export function parseAmount(text) {
  return String(text ?? '').replace(/[\s\u00A0\u202F]/g, '').replace(',', '.')
}

export function formatAmount(hundredths, currency, locale) {
  if (hundredths === null || hundredths === undefined) return ''
  return new Intl.NumberFormat(locale, currency ? { style: 'currency', currency } : { minimumFractionDigits: 2 }).format(hundredths / 100)
}

/** Multipart body, without the empty fields. */
export function toForm(fields) {
  const form = new FormData()
  for (const [name, value] of Object.entries(fields)) if (value !== null && value !== undefined && value !== '') form.append(name, value)
  return form
}
