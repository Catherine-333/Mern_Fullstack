import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate=useNavigate()
    const [userData, setUserData] = useState({ userEmail: "", userPassword: "" })
 
  const handleChange=(e)=>{
   const copy = ({ ...userData, [e.target.name]: e.target.value }); 
    setUserData(copy)
  }
 
  const handleSubmit=(e)=>{
 e.preventDefault()
  const data = JSON.parse(localStorage.getItem("users")) || [];
  const found = data.find((item) =>item.userEmail === userData.userEmail &&
  item.userPassword === userData.userPassword);

if (!found) {
alert("Login Invalid Please Provide Correct Data");
return;

}
localStorage.setItem("isActive", JSON.stringify(found));

setUserData({userEmail: "",userPassword: ""});
  navigate("/dashboard");
  
  }
 
 
 
 
   return (
     <>
 <form onSubmit={handleSubmit}>
 
 <input type="text" name="userEmail" placeholder="Enter the email" onChange={handleChange} value={userData.userEmail}/>
 <input type="text" name="userPassword" placeholder="Enter the password" onChange={handleChange} value={userData.userPassword}/>
  <input type="submit" value="Login" />

 
 </form>
     
 
 
 
     
     
     </>
   )

}

export default Login