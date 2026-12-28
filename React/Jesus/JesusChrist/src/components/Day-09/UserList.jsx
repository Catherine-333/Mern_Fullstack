import { useState } from "react";

function UserList() {
  // 1. Initialize states
  const [users, setUsers] = useState([
    { id: 1, name: "Joseph", age: 25 },
    { id: 2, name: "David", age: 30 },
    { id: 3, name: "Catherine", age: 22 },
  ]);

  const [editId, setEditId] = useState(null);
  const [editedUser, setEditedUser] = useState({});

  // 2. Edit function
  const handleEdit = (index) => {
    setEditId(index);
    setEditedUser({ ...users[index] });
  };

  // 3. Save function
  const handleSave = () => {
    const updatedUsers = [...users];
    updatedUsers[editId] = { ...editedUser };
    setUsers(updatedUsers);
    setEditId(null);
    setEditedUser({});
  };

  // 4. Cancel function
  const handleCancel = () => {
    setEditId(null);
    setEditedUser({});
  };

  // 5. Delete function
  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-800">Editable User List</h2>

      <div className="space-y-3">
        {users.map((user, index) => (
          <div
            key={user.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            {editId === index ? (
              // Edit Mode
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="text"
                  value={editedUser.name}
                  onChange={(e) =>
                    setEditedUser({
                      ...editedUser,
                      name: e.target.value,
                    })
                  }
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                />

                <input
                  type="number"
                  value={editedUser.age}
                  onChange={(e) =>
                    setEditedUser({
                      ...editedUser,
                      age: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 sm:w-28"
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-lg bg-slate-500 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {user.name}
                  </h3>
                  <p className="text-sm text-slate-500">Age: {user.age}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(index)}
                    className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-amber-600"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(index)}
                    className="rounded-lg bg-red-600 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <p className="text-sm text-slate-500">All users have been deleted.</p>
      )}
    </div>
  );
}

export default UserList;
