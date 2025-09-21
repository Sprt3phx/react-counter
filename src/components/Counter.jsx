import CounterLabel from "./CounterLabel.jsx";

function Counter({
  id,
  name,
  value,
  increment,
  onIncrement,
  onDecrement,
  onReset,
  onDelete,
}) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md">
      <CounterLabel name={name} value={value} />
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          onClick={() => onIncrement(id)}
          className="rounded-lg bg-emerald-600 px-3 py-2.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-emerald-700"
        >
          +{increment}
        </button>
        <button
          onClick={() => onDecrement(id)}
          className="rounded-lg bg-rose-600 px-3 py-2.5 text-sm sm:text-base font-semibold text-white shadow-sm  hover:bg-rose-700"
        >
          -{increment}
        </button>
        <button
          onClick={() => onReset(id)}
          className="rounded-lg bg-slate-600 px-3 py-2.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-slate-700"
        >
          Reset
        </button>
        <button
          onClick={() => onDelete(id)}
          className="rounded-lg bg-gray-200 px-3 py-2.5 text-sm sm:text-base font-semibold text-gray-900 shadow-sm hover:bg-gray-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
export default Counter;
