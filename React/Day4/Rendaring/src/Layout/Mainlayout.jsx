import NavBar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'
const Mainlayout = () => {
  return (
   <>
   <NavBar/>
   <Outlet/>
   </>
  )
}

export default Mainlayout
