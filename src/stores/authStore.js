import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loginUser } from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const token = ref(localStorage.getItem('token') || '')

  const isAuthenticated = computed(() => !!token.value)

  async function login(userId) {
    const res = await loginUser(userId)
    user.value = res.data
    token.value = 'fake-jwt-token'
    localStorage.setItem('user', JSON.stringify(res.data))
    localStorage.setItem('token', token.value)
  }

  function logout() {
    user.value = null
    token.value = ''
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  return { user, token, isAuthenticated, login, logout }
})
