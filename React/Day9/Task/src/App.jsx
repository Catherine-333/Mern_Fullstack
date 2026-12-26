
// Task-1 




import React, { useState } from "react";

function UserList() {

  // 1. Initialize states
  const [users, setUsers] = useState([
    { id: 1, name: "Joseph", age: 25 },
    { id: 2, name: "David", age: 30 },
    { id: 3, name: "Catherine", age: 22 }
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
    <div>
      <h2>Editable User List</h2>

      {users.map((user, index) => (

        <div key={user.id}>

          {editId === index ? (

            // Edit Mode
            <div>
              <input
                type="text"
                value={editedUser.name}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    name: e.target.value
                  })
                }
              />

              <input
                type="number"
                value={editedUser.age}
                onChange={(e) =>
                  setEditedUser({
                    ...editedUser,
                    age: e.target.value
                  })
                }
              />

              <button onClick={handleSave}>Save</button>
              <button onClick={handleCancel}>Cancel</button>
            </div>

          ) : (

            // View Mode
            <div>
              <h3>{user.name}</h3>
              <p>Age: {user.age}</p>

              <button onClick={() => handleEdit(index)}>
                Edit
              </button>

              <button onClick={() => handleDelete(index)}>
                Delete
              </button>
            </div>

          )}

        </div>
      ))}

    </div>
  );
}

export default UserList;
