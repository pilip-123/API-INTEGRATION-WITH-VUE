<script setup>
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <nav class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <div class="flex items-center gap-8">
          <router-link to="/" class="text-xl font-bold text-indigo-600">
            BlogSPA
          </router-link>
          <div class="hidden sm:flex gap-6 text-sm font-medium text-gray-600">
            <router-link to="/" class="hover:text-indigo-600 transition">Home</router-link>
            <router-link to="/posts" class="hover:text-indigo-600 transition">Posts</router-link>
            <router-link to="/users" class="hover:text-indigo-600 transition">Users</router-link>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <template v-if="auth.isAuthenticated">
            <span class="text-sm text-gray-500 hidden sm:inline">
              {{ auth.user?.name || 'User' }}
            </span>
            <button
              class="text-sm text-red-600 hover:text-red-800 font-medium"
              @click="handleLogout"
            >
              Logout
            </button>
          </template>
          <router-link
            v-else
            to="/login"
            class="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            Login
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>
