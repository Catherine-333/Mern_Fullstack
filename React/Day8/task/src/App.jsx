// import { useState } from "react"

// const App=()=>{
// const[mydatas,setMyDatas]=useState(["Apple","Mango","Orange"])
// const handleclick=()=>{

// const copy=[...mydatas,"banana","Graps"]
// setMyDatas(copy)


// }
// return(<>

// <input type="text" />
// <button onClick={handleclick}>Adding</button>
// <button>Delete</button>
// {mydatas.map((e,i)=>(
// <p key={i}>{e}</p>


// ))}


// </>)


// }
// export default App




import React, { useState } from "react";

function FruitList() {

  const [fruits, setFruits] = useState([
    "Apple",
    "Banana",
    "Orange"
  ]);


  const [fruit, setFruit] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add and Update Fruit
  const handleAdd = () => {
    if (fruit.trim() === "") {
      return;
    }

    if (editIndex !== null) {
      const updatedFruits = fruits.map((item, index) =>
        index === editIndex ? fruit : item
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
    const updatedFruits = fruits.filter(
      (item, i) => i !== index
    );

    setFruits(updatedFruits);
  };

  // Edit Fruit
  const handleEdit = (index) => {
    setFruit(fruits[index]);
    setEditIndex(index);
  };

  return (
    <div>
      <h2>Fruit List</h2>

      <input
        type="text"
        value={fruit}
        onChange={(e) => setFruit(e.target.value)}
        placeholder="Enter fruit name"
      />

      <button onClick={handleAdd}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul>
        {fruits.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => handleEdit(index)}>
              Edit
            </button>

            <button onClick={() => handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;
