<script setup>
defineProps({
  user: { type: Object, required: true },
})
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition p-6">
    <div class="flex items-center gap-4 mb-3">
      <div class="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-lg">
        {{ user.name.charAt(0) }}
      </div>
      <div>
        <h3 class="font-semibold text-gray-900">{{ user.name }}</h3>
        <p class="text-sm text-gray-500">@{{ user.username }}</p>
      </div>
    </div>
    <p class="text-sm text-gray-600 mb-2">{{ user.email }}</p>
    <p class="text-sm text-gray-500 mb-4">{{ user.company?.name }}</p>
    <router-link
      :to="`/users/${user.id}`"
      class="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
    >
      View Profile →
    </router-link>
  </div>
</template>
