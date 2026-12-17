
// import React, { useState } from 'react'

// const App = () => {
//   console.log("Rendaring");
//   let datas=10
//   const [user,setUser]=useState(0)

  
//   const handleclick=()=>{
//    datas=datas+1
//    console.log(datas);
//    setUser(user+1)
   

//   }
  
//   return (
//    <>
//     <div>

// <h1>Datas : {datas}</h1>
// <p>State : {user}</p>
// <button className='bg-cyan-400 p-1 ' onClick={handleclick}>Change</button>
    
      
//     </div>
    
    
    
    
    
//     </>
//   )
// }

// export default App



// Task 1 – Counter Application

// Difficulty: Beginner

// Counter
// 0
// IncrementDecrementReset

// Requirements
// Initial value should be 0.

// Increment button increases value by 1.

// Decrement button decreases value by 1.

// Reset button changes value to 0.

// Display the updated value in the UI.

// Hint
// const [count, setCount] = useState(0);
// Concepts: Number state, setter function, onClick, functional state update, re-rendering.



// import React, { useState } from 'react'

// const App = () => {
//   let value = 0
//   const[increment,setIncrement]=useState(0)
//   const[decrement,setDecrement]=useState(0)
//   const[reset,setReset]=useState(0)


//   return (
//    <>
   
   
//     <div>
//         <h1>Counter: {increment}</h1>
        
//      <div className='bg-amber-700 p-1 w-25'>
//        <button>Increment</button>
//      </div>
//      <br />
//      <h1>Decrement:{decrement}</h1>
//      <div className='bg-blue-700 p-1 w-25'>
//       <button>Decrement</button>
//      </div>
//      <br />
//       <h1>Reset:{reset}</h1>
//       <div className='bg-fuchsia-500 p-1 w-25'>
//         <button>Reset</button>
//       </div>
//     </div>  

//    </>
//   )
// }

// export default App





import React, { useState } from 'react'

const App = () => {

  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Counter: {count}</h1>

        <div className='bg-amber-700 p-1 w-25'>
          <button onClick={() => setCount(count + 1)}>
            Increment
          </button>
        </div>

        <br />

        <div className='bg-blue-700 p-1 w-25'>
          <button onClick={() => setCount(count - 1)}>
            Decrement
          </button>
        </div>

        <br />

        <div className='bg-fuchsia-500 p-1 w-25'>
          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </>
  )
}

export default App
