import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   
    <>
    <header>  
    
    <div className='bg-blue-500 flex justify-between  p-10'>
    <div >
      Logo
    </div>
    <div className='flex gap-10'>
    <Link to="/">Home</Link>
    <Link to="/About">About</Link>
    <Link to="/Contact">Contact</Link>
    <Link to="/Login">Login</Link>

    </div>
    </div>
    </header>
    </>
  )
}

export default Navbar
