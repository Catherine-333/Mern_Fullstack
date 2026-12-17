
import React, { useState } from 'react'

const App = () => {

  const [show, setShow] = useState(false)

  return (
    <>
      <div>
        <h2>Password</h2>

        <input
          type={show ? "text" : "password"}
          placeholder="Enter Password"
          className="border p-2"
        />

        <br /><br />

        <button
          onClick={() => setShow(!show)}
          className="bg-emerald-300 p-2"
        >
          {show ? "Hide" : "Show"}
        </button>

      </div>
    </>
  )
}

export default App
