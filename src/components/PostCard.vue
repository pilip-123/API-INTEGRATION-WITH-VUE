<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { usePostsStore } from '@/stores/postsStore'
import ConfirmDeleteModal from '@/components/ConfirmDeleteModal.vue'

const props = defineProps({
  post: { type: Object, required: true },
})

const auth = useAuthStore()
const postsStore = usePostsStore()
const showDeleteModal = ref(false)
const deleting = ref(false)

async function handleDelete() {
  deleting.value = true
  try {
    await postsStore.deletePost(props.post.id)
    showDeleteModal.value = false
  } catch {
    deleting.value = false
  }
}
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition p-6 flex flex-col">
    <h3 class="text-lg font-semibold text-gray-900 capitalize mb-2 line-clamp-2">
      {{ post.title }}
    </h3>
    <p class="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
      {{ post.body }}
    </p>
    <div class="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
      <router-link
        :to="`/posts/${post.id}`"
        class="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
      >
        Read more →
      </router-link>
      <div v-if="auth.isAuthenticated" class="flex gap-2">
        <router-link
          :to="`/posts/${post.id}/edit`"
          class="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
        >
          Edit
        </router-link>
        <button
          class="text-xs text-red-600 hover:text-red-800 font-medium disabled:opacity-40"
          :disabled="deleting"
          @click="showDeleteModal = true"
        >
          {{ deleting ? 'Deleting...' : 'Delete' }}
        </button>
      </div>
    </div>

    <ConfirmDeleteModal
      :visible="showDeleteModal"
      @confirm="handleDelete"
      @cancel="showDeleteModal = false"
    />
  </div>
</template>
