<script setup>
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'

const emit = defineEmits(['add'])
const inputValue = ref('')

const handleSubmit = () => {
  if (!inputValue.value.trim()) return
  emit('add', inputValue.value)
  inputValue.value = ''
}
</script>

<template>
  <div class="flex gap-3 mt-6">
    <div class="relative flex-1">
      <input 
        type="text" 
        v-model="inputValue"
        @keydown.enter="handleSubmit"
        placeholder="请输入待办事项..." 
        maxlength="50"
        class="w-full p-3 border-2 border-emerald-100 rounded-lg focus:outline-none focus:border-emerald-500 transition-colors"
      >
      <span class="absolute right-3 bottom-3 text-xs text-gray-400">
        {{ inputValue.length }}/50
      </span>
    </div>
    
    <button 
      @click="handleSubmit"
      :disabled="!inputValue.trim()"
      class="bg-emerald-500 text-white px-6 rounded-lg hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
    >
      <Plus :size="18" /> 添加
    </button>
  </div>
</template>
