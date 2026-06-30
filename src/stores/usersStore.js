import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as userService from '@/services/userService'

export const useUsersStore = defineStore('users', () => {
  const users = ref([])
  const currentUser = ref(null)
  const loading = ref(false)
  const error = ref(null)

  async function fetchUsers() {
    loading.value = true
    error.value = null
    try {
      const res = await userService.fetchUsers()
      users.value = res.data
    } catch (err) {
      error.value = err.message || 'Failed to fetch users'
    } finally {
      loading.value = false
    }
  }

  async function fetchUser(id) {
    loading.value = true
    error.value = null
    try {
      const res = await userService.fetchUser(id)
      currentUser.value = res.data
      return res.data
    } catch (err) {
      error.value = err.message || 'Failed to fetch user'
      return null
    } finally {
      loading.value = false
    }
  }

  return { users, currentUser, loading, error, fetchUsers, fetchUser }
})
