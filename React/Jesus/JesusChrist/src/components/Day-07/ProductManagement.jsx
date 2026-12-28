import { useState } from "react";

const ProductManagement = () => {
  const [products, setProducts] = useState(["Milk", "Rice", "Bread"]);

  // 1. Add multiple products
  const handleAdd = () => {
    const newProducts = ["Apple", "Sugar", "Oil"];
    const updated = [...products, ...newProducts];
    setProducts(updated);
  };

  // 2. Edit an existing product
  const handleEdit = () => {
    const updated = products.map((e, i) => (i === 0 ? "Butter" : e));
    setProducts(updated);
  };

  // 3. Delete an individual product
  const handleDelete = () => {
    const updated = products.filter((e) => e !== "Rice");
    setProducts(updated);
  };

  // 4. Prevent duplicate products
  const handleDuplicate = () => {
    if (!products.includes("Milk")) {
      setProducts([...products, "Milk"]);
    } else {
      alert("Product already exists");
    }
  };

  // 5. Sort products alphabetically
  const handleSort = () => {
    const updated = [...products].sort();
    setProducts(updated);
  };

  // 6. Clear entire list
  const handleClear = () => {
    setProducts([]);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-800">Product Management</h2>

      <div className="flex flex-wrap gap-2">
        {products.length > 0 ? (
          products.map((e, i) => (
            <span
              key={`${e}-${i}`}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700"
            >
              {e}
            </span>
          ))
        ) : (
          <p className="text-sm text-slate-500">Product list is empty.</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Add Multiple
        </button>
        <button
          type="button"
          onClick={handleEdit}
          className="rounded-lg bg-amber-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Delete Rice
        </button>
        <button
          type="button"
          onClick={handleDuplicate}
          className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Check Duplicate
        </button>
        <button
          type="button"
          onClick={handleSort}
          className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Sort
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg bg-slate-700 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default ProductManagement;
