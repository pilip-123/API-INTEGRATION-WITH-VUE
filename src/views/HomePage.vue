<script setup>
import { useAuthStore } from '@/stores/authStore'

const auth = useAuthStore()
</script>

<template>
  <div class="py-12 text-center">
    <h1 class="text-4xl font-bold text-gray-900 mb-4">Welcome to BlogSPA</h1>
    <p class="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
      A modern blog single-page application built with Vue 3, Pinia, Axios, and Tailwind CSS.
    </p>
    <div class="flex justify-center gap-4 flex-wrap">
      <router-link
        to="/posts"
        class="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition"
      >
        Browse Posts
      </router-link>
      <router-link
        to="/users"
        class="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition"
      >
        View Users
      </router-link>
    </div>
    <p v-if="auth.isAuthenticated" class="mt-8 text-gray-500">
      Signed in as <span class="font-semibold">{{ auth.user?.name }}</span>
    </p>
  </div>
</template>
