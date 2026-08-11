import { useRef, useState } from 'react'
import ToggleField from './ToggleField.jsx'

function isOverdue(task) {
  if (!task.dueDate || task.completed) return false
  const today = new Date().toISOString().slice(0, 10)
  return task.dueDate < today
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-')
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function TaskCard({ task, onToggleComplete, onDelete, onEdit }) {
  const cardRef = useRef(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [urgent, setUrgent] = useState(task.urgent)
  const [important, setImportant] = useState(task.important)
  const [dueDate, setDueDate] = useState(task.dueDate || '')

  function handleDragStart(e) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', task.id)
    if (cardRef.current) e.dataTransfer.setDragImage(cardRef.current, 16, 16)
    setIsDragging(true)
  }

  function handleDragEnd() {
    setIsDragging(false)
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"? This cannot be undone.`)) {
      onDelete(task.id)
    }
  }

  function startEdit() {
    setTitle(task.title)
    setUrgent(task.urgent)
    setImportant(task.important)
    setDueDate(task.dueDate || '')
    setIsEditing(true)
  }

  function handleSave(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onEdit(task.id, { title: trimmed, urgent, important, dueDate: dueDate || null })
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <form
        onSubmit={handleSave}
        className="space-y-3 rounded-md border border-slate-300 bg-white p-3 shadow-sm"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          autoFocus
          className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm focus:border-slate-500 focus:outline-none"
        />

        <div className="flex flex-wrap gap-3">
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
        </div>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-md border border-slate-300 px-2 py-1 text-sm focus:border-slate-500 focus:outline-none"
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-md bg-slate-800 px-3 py-1 text-xs font-medium text-white hover:bg-slate-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="rounded-md border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    )
  }

  const overdue = isOverdue(task)

  return (
    <div
      ref={cardRef}
      className={`group flex items-start gap-2 rounded-md border border-slate-200 bg-white p-3 shadow-sm ${
        isDragging ? 'opacity-40' : ''
      }`}
    >
      <span
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        role="presentation"
        aria-hidden="true"
        title="Drag to reorder"
        className="mt-0.5 shrink-0 cursor-grab select-none text-base leading-none text-slate-300 hover:text-slate-500 active:cursor-grabbing"
      >
        ⠿
      </span>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        aria-label={task.completed ? 'Mark task active' : 'Mark task complete'}
        className="mt-0.5 h-4 w-4 shrink-0 accent-slate-700"
      />

      <div className="min-w-0 flex-1">
        <p
          className={`break-words text-sm ${
            task.completed ? 'text-slate-400 line-through' : 'text-slate-800'
          }`}
        >
          {task.title}
        </p>
        {task.dueDate && (
          <span
            className={`mt-1 inline-block rounded px-1.5 py-0.5 text-xs font-medium ${
              overdue ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-500'
            }`}
          >
            {overdue ? 'Overdue: ' : 'Due '}
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>

      <div className="flex shrink-0 gap-1">
        <button
          type="button"
          onClick={startEdit}
          aria-label="Edit task"
          className="rounded px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={handleDelete}
          aria-label="Delete task"
          className="rounded px-1.5 py-0.5 text-xs font-medium text-red-500 hover:bg-red-50 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
