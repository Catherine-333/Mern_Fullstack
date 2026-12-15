import { Route, Routes } from "react-router-dom"
import Contact from "../../Pages/Contact"
import Home from "../../Pages/Home"
import About from "../../Pages/About"
import Login from "../../Pages/Login"
import Mainlayout from "../../Layout/Mainlayout"

const Approutes=()=>{

return(<>
<Routes>
  <Route element={<Mainlayout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/About" element={<About/>}/>
    <Route path="/Contact" element={<Contact/>}/>
    <Route path="/Login" element={<Login/>}/>
  </Route>
</Routes>

</>)    




}
export default Approutes