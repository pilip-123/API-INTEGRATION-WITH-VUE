<script setup>
import { onMounted, watch } from 'vue'
import { usePostsStore } from '@/stores/postsStore'
import { useAuthStore } from '@/stores/authStore'
import PostCard from '@/components/PostCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import Pagination from '@/components/Pagination.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorAlert from '@/components/ErrorAlert.vue'

const postsStore = usePostsStore()
const auth = useAuthStore()

onMounted(() => {
  if (!postsStore.posts.length) postsStore.fetchPosts()
})

watch(() => postsStore.searchQuery, () => {
  postsStore.setPage(1)
})
</script>

<template>
  <div class="py-8">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Posts</h1>
      <div class="flex items-center gap-4 w-full sm:w-auto">
        <SearchBar v-model="postsStore.searchQuery" />
        <router-link
          v-if="auth.isAuthenticated"
          to="/posts/create"
          class="shrink-0 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
        >
          + New Post
        </router-link>
      </div>
    </div>

    <ErrorAlert v-if="postsStore.error" :message="postsStore.error" />

    <LoadingSpinner v-if="postsStore.loading && !postsStore.posts.length" />

    <div
      v-else-if="postsStore.paginatedPosts.length"
      class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <PostCard v-for="post in postsStore.paginatedPosts" :key="post.id" :post="post" />
    </div>

    <div v-else class="text-center py-16 text-gray-500">
      <p class="text-lg">No posts found.</p>
    </div>

    <Pagination
      :current-page="postsStore.currentPage"
      :total-pages="postsStore.totalPages"
      @page-change="postsStore.setPage"
    />
  </div>
</template>
