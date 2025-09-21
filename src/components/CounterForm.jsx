import { useState } from "react";

function CounterForm({ onAddCounter }) {
  const [name, setName] = useState("");
  const [increment, setIncrement] = useState(1);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError("Counter name is required.");
    if (increment <= 0) return setError("Increment must be a positive number.");
    onAddCounter({ name, increment });
    setName("");
    setIncrement(1);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        placeholder="Counter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-lg border p-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
      />
      <input
        type="number"
        min={1}
        value={increment}
        onChange={(e) => setIncrement(Number(e.target.value))}
        className="w-full rounded-lg border p-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
      />

<button
  type="submit"
  className="w-full rounded-lg bg-purple-600 py-2.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-purple-700"
>
  Add Counter
</button>

      <button
        type="button"
        onClick={() => {
          setName("");
          setIncrement(1);
          setError("");
        }}
        className="w-full rounded-lg bg-gray-200 py-2.5 text-sm sm:text-base font-semibold text-gray-900 shadow-sm transition hover:bg-gray-300"
      >
        Clear Form
      </button>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}

export default CounterForm;
