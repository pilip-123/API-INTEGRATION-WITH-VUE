<script setup>
defineProps({
  size: { type: String, default: 'md' },
})

const sizes = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' }
</script>

<template>
  <div class="flex justify-center items-center py-12">
    <div
      class="animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600"
      :class="sizes[size] || sizes.md"
    ></div>
  </div>
</template>
