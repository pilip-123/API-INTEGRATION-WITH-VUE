<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostsStore } from '@/stores/postsStore'
import { useFetch } from '@/composables/useFetch'
import { fetchPost } from '@/services/postService'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const postsStore = usePostsStore()
const { loading, execute } = useFetch()

const title = ref('')
const body = ref('')
const submitting = ref(false)
const error = ref('')

onMounted(async () => {
  const post = await execute(fetchPost, route.params.id)
  if (post) {
    title.value = post.title
    body.value = post.body
  }
})

async function handleSubmit() {
  if (!title.value.trim() || !body.value.trim()) {
    error.value = 'Title and body are required.'
    return
  }
  submitting.value = true
  error.value = ''
  try {
    await postsStore.updatePost(route.params.id, {
      title: title.value,
      body: body.value,
    })
    router.push(`/posts/${route.params.id}`)
  } catch {
    error.value = 'Failed to update post.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="py-8 max-w-2xl mx-auto">
    <LoadingSpinner v-if="loading" />
    <template v-else>
      <h1 class="text-2xl font-bold text-gray-900 mb-6">Edit Post</h1>
      <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            v-model="title"
            type="text"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Body</label>
          <textarea
            v-model="body"
            rows="6"
            class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-y"
          ></textarea>
        </div>
        <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
        <div class="flex justify-end gap-3">
          <router-link
            :to="`/posts/${route.params.id}`"
            class="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            Cancel
          </router-link>
          <button
            type="submit"
            :disabled="submitting"
            class="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ submitting ? 'Updating...' : 'Update Post' }}
          </button>
        </div>
      </form>
    </template>
  </div>
</template>
