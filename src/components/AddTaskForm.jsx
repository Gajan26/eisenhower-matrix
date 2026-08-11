import { useState } from 'react'
import ToggleField from './ToggleField.jsx'

const DEFAULT_URGENT = true
const DEFAULT_IMPORTANT = true

export default function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [urgent, setUrgent] = useState(DEFAULT_URGENT)
  const [important, setImportant] = useState(DEFAULT_IMPORTANT)
  const [dueDate, setDueDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return

    onAdd({ title: trimmed, urgent, important, dueDate: dueDate || null })

    setTitle('')
    setDueDate('')
    setUrgent(DEFAULT_URGENT)
    setImportant(DEFAULT_IMPORTANT)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 flex flex-wrap items-end gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="min-w-[200px] flex-1">
        <label htmlFor="task-title" className="mb-1 block text-xs font-medium text-slate-500">
          Task
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          required
          className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:border-slate-500 focus:outline-none"
        />
      </div>

      <ToggleField
        label="Urgency"
        value={urgent}
        onLabel="Urgent"
        offLabel="Not Urgent"
        onChange={setUrgent}
      />

      <ToggleField
        label="Importance"
        value={important}
        onLabel="Important"
        offLabel="Not Important"
        onChange={setImportant}
      />

      <div>
        <label htmlFor="task-due" className="mb-1 block text-xs font-medium text-slate-500">
          Due date
        </label>
        <input
          id="task-due"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:border-slate-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="rounded-md bg-slate-800 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
      >
        Add task
      </button>
    </form>
  )
}
