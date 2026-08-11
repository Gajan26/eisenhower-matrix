// Small segmented on/off control shared by AddTaskForm and TaskCard's edit
// mode, e.g. Urgent / Not Urgent.
export default function ToggleField({ label, value, onLabel, offLabel, onChange }) {
  return (
    <div>
      <span className="mb-1 block text-xs font-medium text-slate-500">{label}</span>
      <div className="inline-flex overflow-hidden rounded-md border border-slate-300">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`px-3 py-1.5 text-sm font-medium transition-colors ${
            value ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          {onLabel}
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`border-l border-slate-300 px-3 py-1.5 text-sm font-medium transition-colors ${
            !value ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          {offLabel}
        </button>
      </div>
    </div>
  )
}
