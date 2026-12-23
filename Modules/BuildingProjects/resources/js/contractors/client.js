/** Texts by dotted key, with their {values}. */
export function translator(messages) {
  return (key, values = {}) => {
    const text = key.split('.').reduce((node, part) => node?.[part], messages)
    return typeof text === 'string' ? text.replace(/\{(\w+)\}/g, (whole, name) => (name in values ? String(values[name] ?? '') : whole)) : key
  }
}

function csrf() {
  const found = document.cookie.split('; ').find((c) => c.startsWith('XSRF-TOKEN='))
  return found ? decodeURIComponent(found.slice('XSRF-TOKEN='.length)) : ''
}

/** What the screens use of the host's HTTP client, on fetch: same answers, same errors. */
export function createClient(signedOut) {
  async function send(method, url, body, options = {}, again = true) {
    const json = body !== undefined && !(body instanceof FormData)
    const response = await fetch(url, {
      method,
      credentials: 'same-origin',
      headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-XSRF-TOKEN': csrf(), ...(json ? { 'Content-Type': 'application/json' } : {}) },
      body: json ? JSON.stringify(body) : body,
    })
    if (response.status === 419 && again) {
      // The session expired while the page stayed open: the page gives a new one.
      await fetch(window.location.pathname, { credentials: 'same-origin' })
      return send(method, url, body, options, false)
    }
    if (!response.ok) {
      const data = await response.json().catch(() => null)
      if (response.status === 401) signedOut()
      throw Object.assign(new Error(`HTTP ${response.status}`), { response: { status: response.status, data } })
    }
    return { data: options.responseType === 'blob' ? await response.blob() : response.status === 204 ? null : await response.json() }
  }
  return { get: (url, options) => send('GET', url, undefined, options), post: (url, body = {}, options) => send('POST', url, body, options) }
}

/** The page shown for an address: { name, id }. */
export function pageOf(pathname, base) {
  const rest = pathname.startsWith(base) ? pathname.slice(base.length).replace(/^\/|\/$/g, '') : ''
  const document = /^documents\/(\d{1,18})$/.exec(rest)
  if (document) return { name: 'document', id: Number(document[1]) }
  return { name: rest === 'password' ? 'password' : 'home' }
}

const TONES = {
  to_correct: 'amber', to_answer: 'amber', to_deposit: 'amber', with_office: 'blue', with_customer: 'blue',
  handed_over: 'green', you_accepted: 'green', you_did: 'green', finished: 'green', you_refused: 'red', dropped: 'grey',
}

/** A document's state: its colour and words. An approval bears the name the office gave it. */
export function stateOf(document, t, company) {
  return { tone: TONES[document.state] ?? 'grey', text: document.state === 'handed_over' ? document.handover.label : t(`contractors_portal.states.${document.state}`, { company }) }
}
