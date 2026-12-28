import { useState } from "react";

const UserProfileManagement = () => {
  const [user, setUser] = useState({
    name: "Catherine",
    age: 23,
    city: "Chennai",
  });

  // 1. Add email property
  const handleAdd = () => {
    const updated = { ...user, email: "catherine@gmail.com" };
    setUser(updated);
  };

  // 2. Update name
  const handleName = () => {
    const updated = { ...user, name: "Joseph" };
    setUser(updated);
  };

  // 3. Update age
  const handleAge = () => {
    const updated = { ...user, age: 25 };
    setUser(updated);
  };

  // 4. Delete city property
  const handleDelete = () => {
    const { city, ...rest } = user;
    void city;
    setUser(rest);
  };

  // 5. Update multiple properties simultaneously
  const handleMultiple = () => {
    const updated = {
      ...user,
      name: "Yobu",
      age: 30,
      city: "Chennai",
    };
    setUser(updated);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-2xl font-bold text-slate-800">User Details</h2>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Add Email
        </button>
        <button
          type="button"
          onClick={handleName}
          className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Update Name
        </button>
        <button
          type="button"
          onClick={handleAge}
          className="rounded-lg bg-amber-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-amber-700"
        >
          Update Age
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="rounded-lg bg-red-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Delete City
        </button>
        <button
          type="button"
          onClick={handleMultiple}
          className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Update Multiple
        </button>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-600">
          Updated Object:
        </h3>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-emerald-300">
          {JSON.stringify(user, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default UserProfileManagement;
