import TaskCard from './TaskCard.jsx'

export default function Quadrant({ quadrant, tasks, onToggleComplete, onDelete, onEdit, onReorder }) {
  function handleDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  // dropIndex is where the dragged task should land within this quadrant's
  // current task order; dropping past the last card (dropIndex === tasks.length)
  // moves it to the end.
  function handleDrop(e, dropIndex) {
    e.preventDefault()
    e.stopPropagation()
    const draggedId = e.dataTransfer.getData('text/plain')
    const ids = tasks.map((t) => t.id)
    const fromIndex = ids.indexOf(draggedId)
    if (fromIndex === -1 || fromIndex === dropIndex) return

    const reordered = [...ids]
    reordered.splice(fromIndex, 1)
    const adjustedIndex = dropIndex > fromIndex ? dropIndex - 1 : dropIndex
    reordered.splice(adjustedIndex, 0, draggedId)
    onReorder(reordered)
  }

  return (
    <div className={`flex flex-col rounded-lg border ${quadrant.color.panel}`}>
      <div className={`rounded-t-lg border-b px-4 py-3 ${quadrant.color.header}`}>
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${quadrant.color.dot}`} />
          <h2 className="font-semibold">{quadrant.action}</h2>
        </div>
        <p className="text-xs opacity-75">{quadrant.condition}</p>
      </div>

      <div
        className="flex flex-1 flex-col gap-2 p-3"
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, tasks.length)}
      >
        {tasks.length === 0 ? (
          <p className="py-4 text-center text-sm text-slate-400">No tasks</p>
        ) : (
          tasks.map((task, index) => (
            <div key={task.id} onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, index)}>
              <TaskCard
                task={task}
                onToggleComplete={onToggleComplete}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            </div>
          ))
        )}
      </div>
    </div>
  )
}
