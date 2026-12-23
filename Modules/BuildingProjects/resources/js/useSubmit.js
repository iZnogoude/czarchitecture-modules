import { ref } from 'vue'
import { readError } from './shared.js'

/** State of a form being sent: `submit` runs the request and keeps its errors. */
export function useSubmit() {
  const busy = ref(false)
  const error = ref('')
  const errors = ref({})

  /** True when the request succeeded. */
  async function submit(request) {
    busy.value = true
    error.value = ''
    errors.value = {}
    try {
      await request()
      return true
    } catch (e) {
      ({ fields: errors.value, general: error.value } = readError(e))
      return false
    } finally {
      busy.value = false
    }
  }
  return { busy, error, errors, submit }
}
