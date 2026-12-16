import React from 'react'
import { useNavigate } from 'react-router-dom'
import About from './About'

const Home = () => {

 const navigate=useNavigate()


  return (
    <>
    
   <div className='bg-emerald-600'>
     
    <div className='  bg-emerald-700text-2xl '>
      <h1>This is my home pages</h1>
      <button onClick={()=>navigate("/About")} className='border-bs-indigo-300'>Click me</button>

    </div>
   </div>



    </>
  )
}

export default Home
