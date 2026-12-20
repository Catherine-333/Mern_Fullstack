
// import React, { useState } from 'react'

// import { useState } from "react"


// Array add method 1

// const App = () => {

//   const [fruits, setFruits] = useState([
//     "Apple", "Orange", "Mango"
//   ])

//   const handleclick = () => {

//     const copy = [...fruits, "Banana", "Grapes"]

//     setFruits(copy)
//   }

//   return (
//     <>
//       <div>


//         {fruits.map((e, i) => (
//           <div key={i}>
//             <p>{e}</p>
         
//           </div>
//         ))}
        
//         <button onClick={handleclick}>Add</button>
//       </div>
//     </>
//   )
// }

// export default App

// (or)

// Array add method 2



// import React from 'react'
// import { useState } from 'react'

// const App = () => {

//   const [vegitables, setVegitables] = useState([
//     "Potato", "Tomato", "Onion", "Carrot"
//   ])

//   const handleclick = () => {

//     setVegitables((p) => [...p, "Cabbage", "Beans"])

//   }

//   return (
//     <>
//       <div>

//         {vegitables.map((e, i) => (
//           <p key={i}>{e}</p>
//         ))}
//       <button onClick={handleclick}>Adding</button>
//       </div>
//     </>
//   )
// }

// export default App




// Task 1


// Fruit Management


// const App =()=>{


// const [fruits,setFruits]=useState(["Apple","Mango","Banana","Orange"])

//   const [total, setTotal] = useState(0)
//   // Add
// const handleclick=()=>{

// const copy =[...fruits,"Kiwi","Cherry","Jackfruit"]
// setFruits(copy)
  
// }
// // Update

// const handleclickupdate=()=>{

// const copy=[...fruits]
// const Updatedatas=copy.map((e,i)=>i==5?"Muskmelon":e)
// setFruits(Updatedatas)

// }

// // Delete
// const handleclickdelete=()=>{
// const copy=[...fruits]
// const Deletelement=copy.filter((e,i)=>i==6)
// setFruits(Deletelement)


// }

// // TotalCount
// const handleclicktotal =()=>{
// let a =[...fruits]
// let b=a.length
// setTotal(b)

// }

// return(<>

// <div>


// {fruits.map((e,i)=>(
// <div key={i}>
//   <p>{e}</p>
// </div>

// ))}

// {total}



// </div>

// <button onClick={handleclick}>Add</button>
// <br></br><br />

// <button onClick={handleclickupdate}>Update</button>
// <br></br><br />

// <button onClick={handleclickdelete}>Delete</button>
// <br></br><br />

// <button onClick={handleclicktotal}>Total Count</button>


// </>)




// }
// export default App



// Task 2 - Number Management


// import React, { useState } from 'react'

// const App = () => {

//   const [numbers, setNumbers] = useState([
//     10, 20, 30, 40, 50
//   ])

//   // 1. Add a new number
//   const handleAdd = () => {
//     const copy = [...numbers, 60]
//     setNumbers(copy)
//   }

//   // 2. Increase all numbers by 10
//   const handleIncrease = () => {
//     const updated = numbers.map((e) => e + 10)
//     setNumbers(updated)
//   }

//   // 3. Update a selected number
//   const handleUpdate = () => {
//     const updated = numbers.map((e, i) =>
//       i === 2 ? 100 : e
//     )
//     setNumbers(updated)
//   }

//   // 4. Delete all even numbers
//   const handleDelete = () => {
//     const updated = numbers.filter((e) => e % 2 !== 0)
//     setNumbers(updated)
//   }

//   // 5. Sum of all numbers
//   const total = numbers.reduce((sum, e) => sum + e, 0)

//   // 6. Reset array
//   const handleReset = () => {
//     setNumbers([10, 20, 30, 40, 50])
//   }

//   return (
//     <>
//       <h2>Number Operations</h2>

//       <h3>Numbers: {numbers.join(", ")}</h3>

//       <button onClick={handleAdd}>Add</button>
//       <br /><br />

//       <button onClick={handleIncrease}>Increase</button>
//         <br /><br />
//       <button onClick={handleUpdate}>Update</button>
//         <br /><br />
//       <button onClick={handleDelete}>Delete</button>
//         <br /><br />
//       <button onClick={handleReset}>Reset</button>

//       <h3>Total: {total}</h3>
//     </>
//   )
// }

// export default App


// Task 3 – Shopping List



import React, { useState } from 'react'

const App = () => {

  const [products, setProducts] = useState([
    "Milk", "Rice", "Bread"
  ])

  // 1. Add multiple products
  const handleAdd = () => {
    const newProducts = ["Apple", "Sugar", "Oil"]

    const updated = [...products, ...newProducts]
    setProducts(updated)
  }

  // 2. Edit an existing product
  const handleEdit = () => {
    const updated = products.map((e, i) =>
      i === 0 ? "Butter" : e
    )

    setProducts(updated)
  }

  // 3. Delete an individual product
  const handleDelete = () => {
    const updated = products.filter((e) => e !== "Rice")
    setProducts(updated)
  }

  // 4. Prevent duplicate products
  const handleDuplicate = () => {
    if (!products.includes("Milk")) {
      setProducts([...products, "Milk"])
    } else {
      alert("Product already exists")
    }
  }

  // 5. Sort products alphabetically
  const handleSort = () => {
    const updated = [...products].sort()
    setProducts(updated)
  }

  // 6. Clear entire list
  const handleClear = () => {
    setProducts([])
  }

  return (
    <>
      <h2>Product Management</h2>

      {products.map((e, i) => (
        <h3 key={i}>{e}</h3>
      ))}

      <button onClick={handleAdd}>Add Multiple</button>
      <br /><br />
      <button onClick={handleEdit}>Edit</button>
        <br /><br />
      <button onClick={handleDelete}>Delete Rice</button>
        <br /><br />
      <button onClick={handleDuplicate}>Check Duplicate</button>
        <br /><br />
      <button onClick={handleSort}>Sort</button>
        <br /><br />
      <button onClick={handleClear}>Clear</button>

    </>
  )
}

export default App

