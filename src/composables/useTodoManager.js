import { ref } from 'vue'

export function useTodoManager() {
  const todos = ref([])

  const addTodo = (text) => {
    if (!text || !text.trim()) return false
    
    todos.value.push({
      id: Date.now(),
      text: text.trim()
    })
    return true
  }

  const removeTodo = (id) => {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  const clearAll = () => {
    if (window.confirm('确定要清空所有待办事项吗？')) {
      todos.value = []
    }
  }

  return {
    todos,
    addTodo,
    removeTodo,
    clearAll
  }
}
