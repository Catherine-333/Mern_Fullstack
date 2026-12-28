import { useState } from "react";

const FormHandling = () => {
  const [mydata, setMyData] = useState("");
  const [store, setStore] = useState([]);
  const [editId, setEditId] = useState(null);

  const handlechange = (e) => {
    setMyData(e.target.value);
  };

  const handleclick = () => {
    if (mydata.trim() === "") return;
    const copy = [...store, mydata];
    setStore(copy);
    setMyData("");
  };

  const handleEdit = (datas, items) => {
    setMyData(datas);
    setEditId(items);
  };

  // Added missing handler so clicking Update works without crashing
  const handleupdate = (index) => {
    if (mydata.trim() === "") return;
    const updated = store.map((item, i) => (i === index ? mydata : item));
    setStore(updated);
    setEditId(null);
    setMyData("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={mydata}
          onChange={handlechange}
          placeholder="Enter item"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="button"
          onClick={handleclick}
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          Add Array Datas
        </button>
      </div>

      <ul className="space-y-2">
        {store.map((e, i) => (
          <li
            key={i}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5"
          >
            <span className="font-medium text-slate-800">
              {e}
              {editId === i && (
                <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                  Editing
                </span>
              )}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(e, i)}
                className="rounded-md bg-amber-500 px-3 py-1 text-xs font-semibold text-white transition hover:bg-amber-600"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleupdate(i)}
                className="rounded-md bg-emerald-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                Update
              </button>
            </div>
          </li>
        ))}
      </ul>

      {store.length === 0 && (
        <p className="text-sm text-slate-500">
          Add an item above to start building the array.
        </p>
      )}
    </div>
  );
};

export default FormHandling;
