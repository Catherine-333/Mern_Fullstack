import { useState } from "react";

const CounterApp = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="mx-auto max-w-sm space-y-5 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
      <h1 className="text-3xl font-bold text-slate-800">Counter: {count}</h1>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setCount(count + 1)}
          className="rounded-lg bg-amber-700 px-4 py-2 font-semibold text-white transition hover:bg-amber-800"
        >
          Increment
        </button>

        <button
          type="button"
          onClick={() => setCount(count - 1)}
          className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white transition hover:bg-blue-800"
        >
          Decrement
        </button>

        <button
          type="button"
          onClick={() => setCount(0)}
          className="rounded-lg bg-fuchsia-600 px-4 py-2 font-semibold text-white transition hover:bg-fuchsia-700"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default CounterApp;
