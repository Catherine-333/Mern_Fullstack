import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  const navigate=useNavigate()
  return (
    <div>
      <h2>this is about</h2>
      <button onClick={()=>navigate("/About")} className='border-bs-indigo-300'>Click me</button>

    </div>
  )
}

export default About
