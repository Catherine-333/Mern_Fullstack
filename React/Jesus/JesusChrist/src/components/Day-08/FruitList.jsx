import { useState } from "react";

function FruitList() {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Orange"]);
  const [fruit, setFruit] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add and Update Fruit
  const handleAdd = () => {
    if (fruit.trim() === "") {
      return;
    }

    if (editIndex !== null) {
      const updatedFruits = fruits.map((item, index) =>
        index === editIndex ? fruit : item,
      );

      setFruits(updatedFruits);
      setEditIndex(null);
    } else {
      setFruits([...fruits, fruit]);
    }

    setFruit("");
  };

  // Delete Fruit
  const handleDelete = (index) => {
    const updatedFruits = fruits.filter((item, i) => i !== index);
    setFruits(updatedFruits);
  };

  // Edit Fruit
  const handleEdit = (index) => {
    setFruit(fruits[index]);
    setEditIndex(index);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-800">Fruit List</h2>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={fruit}
          onChange={(e) => setFruit(e.target.value)}
          placeholder="Enter fruit name"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />

        <button
          type="button"
          onClick={handleAdd}
          className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="space-y-2">
        {fruits.map((item, index) => (
          <li
            key={index}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5"
          >
            <span className="font-medium text-slate-800">{item}</span>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(index)}
                className="rounded-md bg-amber-500 px-3 py-1 text-xs font-semibold text-white transition hover:bg-amber-600"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDelete(index)}
                className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;
