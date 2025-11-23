<script setup>
defineProps({
  hasTodos: Boolean
})
defineEmits(['clear'])
</script>

<template>
  <div class="flex justify-center mt-8 border-t border-gray-100 pt-6">
    <button 
      @click="$emit('clear')"
      :disabled="!hasTodos"
      :class="[
        'px-6 py-2 rounded-full text-sm font-medium transition-colors',
        hasTodos ? 'bg-gray-600 text-white hover:bg-gray-700' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
      ]"
    >
      清空所有
    </button>
  </div>
</template>
