
// Topic-Object 


// Task-4 User Profile Management

import React, { useState } from 'react'

const App = () => {

  const [user, setUser] = useState({
    name: "Catherine",
    age: 23,
    city: "Chennai"
  })

  // 1. Add email property
  const handleAdd = () => {
    const updated = { ...user, email: "catherine@gmail.com" }
    setUser(updated)
  }

  // 2. Update name
  const handleName = () => {
    const updated = { ...user, name: "Joseph" }
    setUser(updated)
  }

  // 3. Update age
  const handleAge = () => {
    const updated = { ...user, age: 25 }
    setUser(updated)
  }

  // 4. Delete city property
  const handleDelete = () => {
    const { city, ...rest } = user
    setUser(rest)
  }

  // 5. Update multiple properties simultaneously
  const handleMultiple = () => {
    const updated = {
      ...user,
      name: "Yobu",
      age: 30,
      city: "Chennai"
    }

    setUser(updated)
  }

  return (
    <>
      <h2>User Details</h2>

      <button onClick={handleAdd}>Add Email</button>
      <br /><br />
      <button onClick={handleName}>Update Name</button>
      <br /><br />
      <button onClick={handleAge}>Update Age</button>
      <br /><br />
      <button onClick={handleDelete}>Delete City</button>
      <br /><br />
      <button onClick={handleMultiple}>Update Multiple</button>

      <h3>Updated Object:</h3>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </>
  )
}

export default App
