<script setup>
defineProps({ message: { type: String, required: true } })
</script>

<template>
  <div class="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 my-4">
    {{ message }}
  </div>
</template>
