export const API = '/api/v1/building-projects'
/** The same documents, for the customer signed in to the portal of a company. */
export const portalApi = (company) => `/api/v1/${company}/customer/building-projects/documents`
export const PAGES = '/admin/modules/building-projects'
export const PHASES = ['design', 'tender', 'works', 'handover', 'closed']
export const INSURANCE_STATES = ['expired', 'expiring', 'missing', 'valid']

/** Comparable text: lower case, no accents. */
export function plain(text) {
  return String(text ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

/** True when every word of the query is somewhere in the fields. */
export function matches(query, fields) {
  const text = plain(fields.filter(Boolean).join(' '))
  return plain(query).split(/\s+/).every((word) => text.includes(word))
}

/** 'YYYY-MM-DD' as the reader writes it, without any time zone shift. */
export function formatDate(day, locale) {
  if (!day) return ''
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', dateStyle: 'short' }).format(new Date(`${day}T00:00:00Z`))
}

/** A date and time of the API, in the reader's own time zone. */
export function formatMoment(iso, locale) {
  if (!iso) return ''
  return new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso))
}

/** The API answers with codes: { fields: { name: code }, general: code }. */
export function readError(error) {
  const { status, data } = error?.response ?? {}
  if (status === 422 && data?.errors) {
    return { fields: Object.fromEntries(Object.entries(data.errors).map(([k, v]) => [k, v[0]])), general: 'fields' }
  }
  if (status === 409 || status === 429) return { fields: {}, general: (status === 429 && !/^\w+$/.test(data?.message ?? '') ? 'too_many' : data?.message) ?? 'network' }
  return { fields: {}, general: { 401: 'signed_out', 403: 'forbidden', 404: 'not_found', 413: 'file_too_big' }[status] ?? 'network' }
}
