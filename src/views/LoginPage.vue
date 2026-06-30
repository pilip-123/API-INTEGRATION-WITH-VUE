<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const auth = useAuthStore()
const router = useRouter()
const userId = ref('1')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(Number(userId.value))
    router.push('/')
  } catch {
    error.value = 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="bg-white p-8 rounded-xl shadow-sm border border-gray-200 w-full max-w-sm">
      <h1 class="text-2xl font-bold text-gray-900 mb-6 text-center">Sign In</h1>
      <form @submit.prevent="handleLogin">
        <label class="block text-sm font-medium text-gray-700 mb-1">User ID</label>
        <input
          v-model.number="userId"
          type="number"
          min="1"
          max="10"
          class="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
        <p class="text-xs text-gray-400 mb-4">Enter a user ID from 1 to 10 (JSONPlaceholder users)</p>
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 transition"
        >
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
        <p v-if="error" class="text-red-600 text-sm mt-3 text-center">{{ error }}</p>
      </form>
    </div>
  </div>
</template>
