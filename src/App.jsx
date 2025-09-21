import Counter from "./components/Counter.jsx";
import CounterForm from "./components/CounterForm.jsx";
import { useState } from 'react'
import './App.css'


function App() {
  const [count, setCount] = useState([]);

  const addCounter = ({ name, increment }) => {
    setCount((prev) => [
      ...prev, 
      { id: Date.now(), name, value: 0, increment: Number(increment) || 1 },
    ]);
  }

  const incrementCounter = (id) => {
    setCount((prevCounters) =>
      prevCounters.map((c) => (c.id === id ? {...c, value: c.value + c.increment } : c))
    );
  };

  const decrementCounter = (id) => {
    setCount((prev) =>
      prev.map((c) => c.id === id ? {...c, value: c.value - c.increment } : c)
    );
  }
    
  const resetCounter = (id) => {
    setCount((prev) =>
      prev.map((c) => (c.id === id ? { ...c, value: 0 } : c))
    );
  };

  const deleteCounter = (id) => {
    setCount((prev) => prev.filter((c) => c.id !== id));
  };


  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <h1 className="text-3xl font-bold text-purple-600">
            React Counter App
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add counters and manage them below.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        {/* Form */}
        <section className="mb-8 rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-lg font-semibold">New Counter</h2>
          <CounterForm onAddCounter={addCounter} />
        </section>

        {/* List */}
        {count.length === 0 ? (
          <div className="rounded-xl border bg-white p-5 text-center text-gray-600 shadow-sm">No counters yet. Add one above!</div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {count.map((c) => (
              <Counter
                key={c.id}
                id={c.id}
                name={c.name}
                value={c.value}
                increment={c.increment}
                onIncrement={incrementCounter}
                onDecrement={decrementCounter}
                onReset={resetCounter}
                onDelete={deleteCounter}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App
