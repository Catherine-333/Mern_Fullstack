// Task 1: Log Count Value With a Dependency Array


// import React, { useState, useEffect } from 'react'

// const Timer = () => {

//   const [count, setCount] = useState(0)

//   useEffect(() => {
//     console.log("Count value:", count)
//   }, [count])

//   const handleClick = () => {
//     setCount(count + 1)
//   }

//   return (
//     <>
//       <p>Count: {count}</p>

//       <button onClick={handleClick}> Increment </button>
//     </>
//   )
// }

// export default Timer



// Task 2: Observe Effect Behavior Without a Dependency Array


// import React, { useState, useEffect } from 'react'

// const Timer = () => {

//   const [count, setCount] = useState(0)

//   useEffect(() => {
//     console.log("Count value:", count)
//   })

//   const handleClick = () => {
//     setCount(count + 1) 
//   }

//   return (
//     <>
//       <p>Count: {count}</p>
//       <button onClick={handleClick}>Increment</button>
//     </>
//   )
// }

// export default Timer



// Task 3: Create a Timer With setInterval and Cleanup

// import React, { useState, useEffect } from 'react'

// const Timer = () => {

//   const [count, setCount] = useState(0)

//   useEffect(() => {

//     const timerId = setInterval(() => {
//       setCount((prev) => prev + 1)
//     }, 1000)

//     return () => {
//       clearInterval(timerId)
//     }

//   }, [])

//   return (
//     <>
//       <h1>{count}</h1>
//     </>
//   )
// }

// export default Timer


// Task 4: Create a One-Time Timeout With setTimeout and Cleanup

// import React, { useEffect } from 'react'

// const Timer = () => {

//   useEffect(() => {

//     const timeoutId = setTimeout(() => {
//       console.log("One-time message after 3 seconds")
//     }, 3000)

//     return () => {
//       clearTimeout(timeoutId)
//     }

//   }, [])

//   return (
//     <>
//       <h1>Check Browser Console</h1>
//     </>
//   )
// }

// export default Timer



// Task 5: Combined Counter With Conditional Logging and Timer Cleanup


import React, { useState, useEffect } from 'react'

const Timer = () => {

  const [count, setCount] = useState(0)

  // First useEffect: Log count when it changes
  useEffect(() => {
    console.log("Count value:", count)
  }, [count])


  // Second useEffect: Automatic timer
  useEffect(() => {

    const timerId = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)

    return () => {
      clearInterval(timerId)
    }

  }, [])


  const handleClick = () => {
    setCount(count + 1)
  }

  return (
    <>
      <p>Count: {count}</p>

      <button onClick={handleClick}>
        Increment
      </button>
    </>
  )
}

export default Timer