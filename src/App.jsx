import { useTasks } from './hooks/useTasks.js'
import Matrix from './components/Matrix.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'
import ClearAllButton from './components/ClearAllButton.jsx'

export default function App() {
  const { tasks, addTask, editTask, deleteTask, toggleComplete, clearAll, reorderTasks } = useTasks()

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Eisenhower Matrix</h1>
          <p className="text-sm text-slate-500">Prioritize what matters. Everything saves automatically.</p>
        </div>
        <ClearAllButton onClear={clearAll} />
      </header>

      <Matrix
        tasks={tasks}
        onToggleComplete={toggleComplete}
        onDelete={deleteTask}
        onEdit={editTask}
        onReorder={reorderTasks}
      />

      <AddTaskForm onAdd={addTask} />
    </div>
  )
}
