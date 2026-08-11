// Centralized quadrant definitions: labels, action words, colors, and the
// urgent/important combination each one maps to. Matrix, Quadrant, and
// TaskCard all read from here so there are no magic strings scattered around.
export const QUADRANTS = [
  {
    id: 'do',
    urgent: true,
    important: true,
    name: 'Do',
    action: 'Do First',
    condition: 'Important & Urgent',
    color: {
      panel: 'bg-rose-50 border-rose-200',
      header: 'bg-rose-100 text-rose-900 border-rose-200',
      dot: 'bg-rose-500',
    },
  },
  {
    id: 'schedule',
    urgent: false,
    important: true,
    name: 'Schedule',
    action: 'Decide',
    condition: 'Important & Not Urgent',
    color: {
      panel: 'bg-violet-50 border-violet-200',
      header: 'bg-violet-100 text-violet-900 border-violet-200',
      dot: 'bg-violet-500',
    },
  },
  {
    id: 'delegate',
    urgent: true,
    important: false,
    name: 'Delegate',
    action: 'Delegate',
    condition: 'Not Important & Urgent',
    color: {
      panel: 'bg-teal-50 border-teal-200',
      header: 'bg-teal-100 text-teal-900 border-teal-200',
      dot: 'bg-teal-500',
    },
  },
  {
    id: 'delete',
    urgent: false,
    important: false,
    name: 'Delete',
    action: 'Eliminate',
    condition: 'Not Important & Not Urgent',
    color: {
      panel: 'bg-stone-50 border-stone-200',
      header: 'bg-stone-200 text-stone-800 border-stone-300',
      dot: 'bg-stone-500',
    },
  },
]

// Derive the quadrant for a task from its urgent/important flags at render
// time -- quadrant membership is never stored on the task itself.
export function getQuadrant(task) {
  return QUADRANTS.find((q) => q.urgent === task.urgent && q.important === task.important)
}
