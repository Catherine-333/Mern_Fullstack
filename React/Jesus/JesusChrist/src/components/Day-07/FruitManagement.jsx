import { useState } from "react";

const FruitManagement = () => {
  const [fruits, setFruits] = useState(["Apple", "Mango", "Banana", "Orange"]);
  const [total, setTotal] = useState(0);

  // Add
  const handleclick = () => {
    const copy = [...fruits, "Kiwi", "Cherry", "Jackfruit"];
    setFruits(copy);
  };

  // Update
  const handleclickupdate = () => {
    const copy = [...fruits];
    const updatedatas = copy.map((e, i) => (i === 5 ? "Muskmelon" : e));
    setFruits(updatedatas);
  };

  // Delete (removes index 6 if present; original commented code had i == 6)
  const handleclickdelete = () => {
    const copy = [...fruits];
    const deleteElement = copy.filter((_, i) => i !== 6);
    setFruits(deleteElement);
  };

  // TotalCount
  const handleclicktotal = () => {
    const a = [...fruits];
    setTotal(a.length);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-800">Fruit Management</h2>

      <div className="flex flex-wrap gap-2">
        {fruits.map((e, i) => (
          <span
            key={`${e}-${i}`}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700"
          >
            {i}: {e}
          </span>
        ))}
      </div>

      <p className="text-sm font-semibold text-slate-700">
        Total Count: <span className="text-blue-600">{total}</span>
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleclick}
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Add
        </button>
        <button
          type="button"
          onClick={handleclickupdate}
          className="rounded-lg bg-amber-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Update
        </button>
        <button
          type="button"
          onClick={handleclickdelete}
          className="rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Delete
        </button>
        <button
          type="button"
          onClick={handleclicktotal}
          className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Total Count
        </button>
      </div>
    </div>
  );
};

export default FruitManagement;
