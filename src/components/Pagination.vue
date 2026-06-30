<script setup>
defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})
const emit = defineEmits(['page-change'])
</script>

<template>
  <div v-if="totalPages > 1" class="flex justify-center items-center gap-2 mt-8">
    <button
      :disabled="currentPage <= 1"
      class="px-3 py-1 rounded border text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
      @click="emit('page-change', currentPage - 1)"
    >
      Prev
    </button>
    <span class="text-sm text-gray-600">
      Page {{ currentPage }} of {{ totalPages }}
    </span>
    <button
      :disabled="currentPage >= totalPages"
      class="px-3 py-1 rounded border text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
      @click="emit('page-change', currentPage + 1)"
    >
      Next
    </button>
  </div>
</template>
