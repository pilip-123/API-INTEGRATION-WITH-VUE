<script setup>
import { onMounted } from 'vue'
import { useUsersStore } from '@/stores/usersStore'
import UserCard from '@/components/UserCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorAlert from '@/components/ErrorAlert.vue'

const usersStore = useUsersStore()

onMounted(() => {
  if (!usersStore.users.length) usersStore.fetchUsers()
})
</script>

<template>
  <div class="py-8">
    <h1 class="text-2xl font-bold text-gray-900 mb-8">Users</h1>

    <ErrorAlert v-if="usersStore.error" :message="usersStore.error" />

    <LoadingSpinner v-if="usersStore.loading && !usersStore.users.length" />

    <div
      v-else-if="usersStore.users.length"
      class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <UserCard v-for="user in usersStore.users" :key="user.id" :user="user" />
    </div>

    <div v-else class="text-center py-16 text-gray-500">
      <p class="text-lg">No users found.</p>
    </div>
  </div>
</template>
