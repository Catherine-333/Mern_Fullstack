import  { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const navigate=useNavigate()
    const [userData, setUserData] = useState({ userName: "", userEmail: "", userPassword: "" })

 const handleChange=(e)=>{
  const copy =({ ...userData, [e.target.name]: e.target.value }); 
 setUserData(copy)
 }

 const handleSubmit=(e)=>{
e.preventDefault()
const data = JSON.parse(localStorage.getItem("users")) || [];
const obj = {id: Date.now(),name: userData.userName,email: userData.userEmail,password: userData.userPassword};
 data.push(obj);

localStorage.setItem("users", JSON.stringify(data));
alert("Successfully Registered");

setUserData({userName: "", userEmail: "",userPassword: ""});
navigate("/login");
 
 }




  return (
    <>
<form onSubmit={handleSubmit}>
<input type="text" name="userName" placeholder="Enter the name" onChange={handleChange} value={userData.userName}/>
<input type="text" name="userEmail" placeholder="Enter the email" onChange={handleChange} value={userData.userEmail}/>
<input type="text" name="userPassword" placeholder="Enter the password" onChange={handleChange} value={userData.userPassword}/>
<input type="submit" value="Register"/>

</form>
    



    
    
    </>
  )
}

export default Register