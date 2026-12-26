import { useState } from "react"

const App=()=>{

const [mydatas,setMyDatas]=useState({username:"",userAge:"",userEmail:""})

const handleChange=(event)=>{
  const {name,value}=event  .target
  setMyDatas((p)=>({...p,[name]:value}))
}

const handleSubmit=(event)=>{
  event.preventDefault()
  console.log(mydatas)
}

return(
  <>
  
  <form onSubmit={handleSubmit}>
    
  <input type="text" name="username" onChange={handleChange} placeholder="Enter the Name" value={mydatas.username} />
  <input type="number" name="userAge" onChange={handleChange} placeholder="Enter the Age" value={mydatas.userAge} />
  <input type="email" name="userEmail" onChange={handleChange} placeholder="Enter the Email" value={mydatas.userEmail} /> 
  <input type="submit" value="Adding" />
  </form>
  
  </>
)


}
export default App











