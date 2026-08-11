// Thin localStorage read/write helpers -- the only place that touches
// localStorage directly (used by useTasks.js).
const STORAGE_KEY = 'eisenhower-matrix-tasks'

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Storage unavailable or full -- fail silently, in-memory state still works.
  }
}
