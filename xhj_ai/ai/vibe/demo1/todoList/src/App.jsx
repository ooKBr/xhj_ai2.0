import { useState } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'

function App() {
  // 状态层：唯一数据源（Task = { id, text, completed }）
  const [tasks, setTasks] = useState([])

  // 新增：追加到队尾，id 用内置 crypto.randomUUID()
  const addTask = (text) => {
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, completed: false },
    ])
  }

  // 切换完成状态：命中 id 后翻转 completed
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  // 删除：过滤掉目标 id
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  // 拖拽排序：根据 activeId/overId 定位索引，用 arrayMove 重排
  const reorderTasks = (activeId, overId) => {
    setTasks((prev) => {
      const oldIndex = prev.findIndex((t) => t.id === activeId)
      const newIndex = prev.findIndex((t) => t.id === overId)
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  return (
    <main className="mx-auto max-w-md px-6 py-10">
      <h1 className="mb-6 text-center text-2xl font-semibold text-slate-800">
        待办清单
      </h1>

      <TodoInput onAdd={addTask} />

      <TodoList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onReorder={reorderTasks}
      />
    </main>
  )
}

export default App
