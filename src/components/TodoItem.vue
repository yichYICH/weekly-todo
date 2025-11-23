<script setup>
import { Trash2 } from 'lucide-vue-next'

defineProps({
  todo: {
    type: Object,
    required: true
  }
})

defineEmits(['delete'])
</script>

<template>
  <div class="group flex items-center justify-between bg-white p-4 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200">
    <div class="flex items-center gap-3 overflow-hidden">
      <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></div>
      <span class="text-gray-700 text-base truncate pr-4">{{ todo.text }}</span>
    </div>
    
    <button 
      @click="$emit('delete', todo.id)"
      class="opacity-0 group-hover:opacity-100 text-red-500 hover:bg-red-50 p-2 rounded transition-all flex items-center gap-1"
    >
      <Trash2 :size="16" />
      <span class="text-sm">删除</span>
    </button>
  </div>
</template>
