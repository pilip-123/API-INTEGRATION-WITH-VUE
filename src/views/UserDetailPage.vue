<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUsersStore } from '@/stores/usersStore'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorAlert from '@/components/ErrorAlert.vue'

const route = useRoute()
const usersStore = useUsersStore()

onMounted(() => {
  usersStore.fetchUser(route.params.id)
})
</script>

<template>
  <div class="py-8 max-w-3xl mx-auto">
    <LoadingSpinner v-if="usersStore.loading" />
    <ErrorAlert v-else-if="usersStore.error" :message="usersStore.error" />

    <div v-else-if="usersStore.currentUser" class="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div class="flex items-center gap-4 mb-6">
        <div class="h-16 w-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-2xl">
          {{ usersStore.currentUser.name.charAt(0) }}
        </div>
        <div>
          <h1 class="text-2xl font-bold text-gray-900">{{ usersStore.currentUser.name }}</h1>
          <p class="text-gray-500">@{{ usersStore.currentUser.username }}</p>
        </div>
      </div>

      <div class="grid sm:grid-cols-2 gap-6">
        <div>
          <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Contact</h2>
          <p class="text-gray-700">{{ usersStore.currentUser.email }}</p>
          <p class="text-gray-700">{{ usersStore.currentUser.phone }}</p>
          <p class="text-gray-700">{{ usersStore.currentUser.website }}</p>
        </div>
        <div>
          <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Address</h2>
          <p class="text-gray-700">{{ usersStore.currentUser.address?.street }}, {{ usersStore.currentUser.address?.suite }}</p>
          <p class="text-gray-700">{{ usersStore.currentUser.address?.city }}, {{ usersStore.currentUser.address?.zipcode }}</p>
        </div>
        <div class="sm:col-span-2">
          <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Company</h2>
          <p class="text-gray-700 font-medium">{{ usersStore.currentUser.company?.name }}</p>
          <p class="text-gray-600 text-sm">{{ usersStore.currentUser.company?.catchPhrase }}</p>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-16 text-gray-500">
      <p class="text-lg">User not found.</p>
    </div>
  </div>
</template>
