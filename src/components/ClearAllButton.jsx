export default function ClearAllButton({ onClear }) {
  function handleClick() {
    if (window.confirm('Clear all tasks? This cannot be undone.')) {
      onClear()
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
    >
      Clear all
    </button>
  )
}
