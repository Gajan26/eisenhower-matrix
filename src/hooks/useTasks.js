import { useCallback, useEffect, useState } from 'react'
import { loadTasks, saveTasks } from '../lib/storage'

// Single source of truth for task data. Owns the load-on-start /
// save-on-every-change localStorage lifecycle plus all task mutations.
export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = useCallback(({ title, urgent, important, dueDate }) => {
    const task = {
      id: crypto.randomUUID(),
      title,
      urgent,
      important,
      dueDate: dueDate || null,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [...prev, task])
  }, [])

  const editTask = useCallback((id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)))
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toggleComplete = useCallback((id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }, [])

  const clearAll = useCallback(() => {
    setTasks([])
  }, [])

  // Reorders a contiguous subset of tasks (e.g. the tasks in one quadrant)
  // to match orderedIds, without disturbing the relative order of any other
  // tasks. The reordered block is reinserted where its first member used to be.
  const reorderTasks = useCallback((orderedIds) => {
    setTasks((prev) => {
      const idSet = new Set(orderedIds)
      const byId = new Map(prev.filter((t) => idSet.has(t.id)).map((t) => [t.id, t]))
      const rest = []
      let insertPos = -1
      prev.forEach((t) => {
        if (idSet.has(t.id)) {
          if (insertPos === -1) insertPos = rest.length
        } else {
          rest.push(t)
        }
      })
      if (insertPos === -1) return prev
      const block = orderedIds.map((id) => byId.get(id))
      return [...rest.slice(0, insertPos), ...block, ...rest.slice(insertPos)]
    })
  }, [])

  return { tasks, addTask, editTask, deleteTask, toggleComplete, clearAll, reorderTasks }
}
