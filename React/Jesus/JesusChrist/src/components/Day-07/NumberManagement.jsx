import { useState } from "react";

const NumberManagement = () => {
  const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);

  // 1. Add a new number
  const handleAdd = () => {
    const copy = [...numbers, 60];
    setNumbers(copy);
  };

  // 2. Increase all numbers by 10
  const handleIncrease = () => {
    const updated = numbers.map((e) => e + 10);
    setNumbers(updated);
  };

  // 3. Update a selected number
  const handleUpdate = () => {
    const updated = numbers.map((e, i) => (i === 2 ? 100 : e));
    setNumbers(updated);
  };

  // 4. Delete all even numbers
  const handleDelete = () => {
    const updated = numbers.filter((e) => e % 2 !== 0);
    setNumbers(updated);
  };

  // 5. Sum of all numbers
  const total = numbers.reduce((sum, e) => sum + e, 0);

  // 6. Reset array
  const handleReset = () => {
    setNumbers([10, 20, 30, 40, 50]);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-800">Number Operations</h2>

      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-medium text-slate-500">Numbers</p>
        <p className="mt-1 text-lg font-bold text-slate-800">
          {numbers.length > 0 ? numbers.join(", ") : "Empty array"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Add
        </button>
        <button
          type="button"
          onClick={handleIncrease}
          className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Increase
        </button>
        <button
          type="button"
          onClick={handleUpdate}
          className="rounded-lg bg-amber-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Update
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Delete
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg bg-slate-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Reset
        </button>
      </div>

      <h3 className="text-lg font-bold text-slate-800">
        Total: <span className="text-blue-600">{total}</span>
      </h3>
    </div>
  );
};

export default NumberManagement;
