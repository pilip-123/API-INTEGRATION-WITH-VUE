import { ref, onUnmounted } from 'vue'

export function useFetch() {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)
  const controller = ref(null)

  async function execute(fn, ...args) {
    cancel()
    controller.value = new AbortController()
    loading.value = true
    error.value = null

    try {
      const response = await fn(...args, { signal: controller.value.signal })
      data.value = response.data
      return response.data
    } catch (err) {
      if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
        error.value = err.response?.data?.message || err.message || 'Something went wrong'
      }
      return null
    } finally {
      loading.value = false
    }
  }

  function cancel() {
    if (controller.value) {
      controller.value.abort()
      controller.value = null
    }
  }

  function retry(fn, ...args) {
    return execute(fn, ...args)
  }

  onUnmounted(cancel)

  return { data, loading, error, execute, cancel, retry }
}
