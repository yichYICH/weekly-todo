<script setup>
import { useTodoManager } from '@/composables/useTodoManager'
import TodoHeader from '@/components/TodoHeader.vue'
import TodoItem from '@/components/TodoItem.vue'
import TodoInput from '@/components/TodoInput.vue'
import TodoFooter from '@/components/TodoFooter.vue'

const { todos, addTodo, removeTodo, clearAll } = useTodoManager()
</script>

<template>
  <main class="w-full max-w-lg mx-auto mt-20 bg-white p-8 rounded-2xl shadow-xl">
    <TodoHeader />

    <div class="space-y-3 min-h-[120px]">
      <div v-if="todos.length === 0" class="text-center text-gray-400 py-8">
        暂无待办事项
      </div>
      
      <TransitionGroup name="list">
        <TodoItem 
          v-for="todo in todos" 
          :key="todo.id" 
          :todo="todo" 
          @delete="removeTodo" 
        />
      </TransitionGroup>
    </div>

    <TodoInput @add="addTodo" />
    <TodoFooter :hasTodos="todos.length > 0" @clear="clearAll" />
  </main>
</template>

<style>
.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
