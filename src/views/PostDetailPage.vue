<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostsStore } from '@/stores/postsStore'
import { useUsersStore } from '@/stores/usersStore'
import { useAuthStore } from '@/stores/authStore'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorAlert from '@/components/ErrorAlert.vue'
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal.vue'
import { fetchPost as apiFetchPost } from '@/services/postService'
import { fetchUser as apiFetchUser } from '@/services/userService'

const route = useRoute()
const router = useRouter()
const postsStore = usePostsStore()
const usersStore = useUsersStore()
const auth = useAuthStore()

const post = ref(null)
const author = ref(null)
const loading = ref(true)
const error = ref(null)

const controller = new AbortController()
const showDeleteModal = ref(false)
const deleting = ref(false)

const postId = Number(route.params.id)

onMounted(async () => {
  const hasPostInStore = postsStore.currentPost?.id === postId
  const hasUserInStore = usersStore.currentUser?.id === postId

  if (hasPostInStore) post.value = postsStore.currentPost
  if (hasUserInStore) author.value = usersStore.currentUser

  const needFetch = !hasPostInStore || !hasUserInStore
  if (!needFetch) {
    loading.value = false
    return
  }

  try {
    const promises = []
    if (!hasPostInStore) promises.push(apiFetchPost(route.params.id, { signal: controller.signal }))
    if (!hasUserInStore) promises.push(apiFetchUser(route.params.id, { signal: controller.signal }))

    const results = await Promise.all(promises)

    let idx = 0
    if (!hasPostInStore) post.value = results[idx++].data
    if (!hasUserInStore) author.value = results[idx].data
  } catch (err) {
    if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
      error.value = err.message || 'Failed to load post.'
    }
  } finally {
    loading.value = false
  }
})

onUnmounted(() => controller.abort())

async function handleDelete() {
  deleting.value = true
  try {
    await postsStore.deletePost(post.value.id)
    showDeleteModal.value = false
    router.push('/posts')
  } catch {
    deleting.value = false
  }
}
</script>

<template>
  <div class="py-8 max-w-3xl mx-auto">
    <LoadingSpinner v-if="loading" />
    <ErrorAlert v-else-if="error" :message="error" />

    <div v-else-if="post" class="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div class="flex justify-between items-start mb-6">
        <h1 class="text-2xl font-bold text-gray-900 capitalize">{{ post.title }}</h1>
        <div v-if="auth.isAuthenticated" class="flex gap-2 shrink-0">
          <router-link
            :to="`/posts/${post.id}/edit`"
            class="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Edit
          </router-link>
          <button
            class="text-sm text-red-600 hover:text-red-800 font-medium"
            @click="showDeleteModal = true"
          >
            Delete
          </button>
        </div>
      </div>

      <p class="text-gray-700 leading-relaxed mb-8">{{ post.body }}</p>

      <div v-if="author" class="border-t border-gray-100 pt-6">
        <h2 class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Author</h2>
        <router-link
          :to="`/users/${author.id}`"
          class="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 -ml-2 transition"
        >
          <div class="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
            {{ author.name.charAt(0) }}
          </div>
          <div>
            <p class="font-medium text-gray-900">{{ author.name }}</p>
            <p class="text-sm text-gray-500">{{ author.email }}</p>
          </div>
        </router-link>
      </div>
    </div>

    <div v-else class="text-center py-16 text-gray-500">
      <p class="text-lg">Post not found.</p>
    </div>

    <ConfirmDeleteModal
      :visible="showDeleteModal"
      @confirm="handleDelete"
      @cancel="showDeleteModal = false"
    />
  </div>
</template>
