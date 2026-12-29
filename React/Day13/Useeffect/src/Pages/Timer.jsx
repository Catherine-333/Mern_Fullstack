import React, { useEffect, useState } from 'react'

const Timer = () => {
  const [count, setCount] = useState(0)
  const [issearch, setissearch] = useState(false)

  useEffect(() => {
    if (!issearch) return

    const timer = setInterval(() => {
      setCount((previousCount) => previousCount + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [issearch])

  const handleclick = () => {
    setissearch((p) => !p)
  }

  const handlereset = () => {
    setCount(0)
    setissearch(false)
  }

  return (
    <>
      <div>
        <h1>{count} Seconds</h1>
        <button onClick={handleclick}>start
        </button>
        <button onClick={handlereset}>Reset</button>
      </div>
    </>
  )
}

export default Timer
