import { QUADRANTS, getQuadrant } from '../lib/quadrants.js'
import Quadrant from './Quadrant.jsx'

const axisLabel = 'text-xs font-semibold uppercase tracking-wide text-slate-400'

export default function Matrix({ tasks, onToggleComplete, onDelete, onEdit, onReorder }) {
  const tasksByQuadrant = Object.fromEntries(
    QUADRANTS.map((q) => [q.id, tasks.filter((t) => getQuadrant(t)?.id === q.id)]),
  )

  const [q1, q2, q3, q4] = QUADRANTS // do, schedule, delegate, delete

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-[auto_1fr_1fr] sm:grid-rows-[auto_1fr_1fr] sm:gap-4">
      <div className="hidden sm:block" />
      <div className={`hidden items-end justify-center pb-1 sm:flex ${axisLabel}`}>Urgent</div>
      <div className={`hidden items-end justify-center pb-1 sm:flex ${axisLabel}`}>Not Urgent</div>

      <div className={`hidden items-center justify-center pr-1 sm:flex ${axisLabel}`}>
        <span className="[writing-mode:vertical-rl] rotate-180">Important</span>
      </div>
      <Quadrant
        quadrant={q1}
        tasks={tasksByQuadrant[q1.id]}
        onToggleComplete={onToggleComplete}
        onDelete={onDelete}
        onEdit={onEdit}
        onReorder={onReorder}
      />
      <Quadrant
        quadrant={q2}
        tasks={tasksByQuadrant[q2.id]}
        onToggleComplete={onToggleComplete}
        onDelete={onDelete}
        onEdit={onEdit}
        onReorder={onReorder}
      />

      <div className={`hidden items-center justify-center pr-1 sm:flex ${axisLabel}`}>
        <span className="[writing-mode:vertical-rl] rotate-180">Not Important</span>
      </div>
      <Quadrant
        quadrant={q3}
        tasks={tasksByQuadrant[q3.id]}
        onToggleComplete={onToggleComplete}
        onDelete={onDelete}
        onEdit={onEdit}
        onReorder={onReorder}
      />
      <Quadrant
        quadrant={q4}
        tasks={tasksByQuadrant[q4.id]}
        onToggleComplete={onToggleComplete}
        onDelete={onDelete}
        onEdit={onEdit}
        onReorder={onReorder}
      />
    </div>
  )
}
