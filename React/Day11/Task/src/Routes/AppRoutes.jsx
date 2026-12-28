import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Login from '../Component/Login'
import DashBorad from '../Component/DashBorad'
import Register from '../Component/Register'
const AppRoutes = () => {
  return (
    <div>
     <Routes>
        
    <Route path='/' element={<Register/>}/>
    <Route path='/Login' element={<Login/>}/>    
    <Route path='/DashBorad' element={<DashBorad/>}/>     
        
    </Routes> 
    </div>
  )
}

export default AppRoutes
