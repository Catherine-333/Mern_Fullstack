import { useState } from "react";

const App = () => {

  const [userdatas,setUserDatas] = useState({username:"",useremail:"",userage:""})

  const [arr,setArr] = useState([])

  const [editId,setEditId] = useState(null)


  const handleChange = (e) => {

    const copy = {...userdatas, [e.target.name]:e.target.value}

    setUserDatas(copy)
    
  };


const handleClick = (e) => {

  e.preventDefault()

  const obj = {id:Date.now(),username:userdatas.username,useremail:userdatas.useremail,userage:userdatas.userage}

  setArr((p)=>[...p,obj])

  alert("Successfully done")

  setUserDatas({username:"",useremail:"",userage:""})
  
};


const handleEdit = (users) => {

  setUserDatas(users)
  setEditId(users.id)
  
};

const handleDetele = (userid) => {

  setArr((p)=>[...p].filter((e)=>e.id!==userid))
  
};


const handleUpdate = (e) => {

  e.preventDefault()

  setArr((p)=>[...p].map((e)=>e.id==editId?{...e,...userdatas}:e))

  alert("Successfully Updated")
  
  setUserDatas({userage:"",useremail:"",username:""})

  setEditId(null)
  
};

  return (
    <>
      <form className="flex gap-3">
        <input type="text" name="username" placeholder="Enter the Name" onChange={handleChange} value={userdatas.username} className="border-1 text-center" />
        <input type="text" name="useremail" placeholder="Enter the Email" onChange={handleChange} value={userdatas.useremail} className="border-1 text-center" />
        <input type="text" name="userage" placeholder="Enter the Age" onChange={handleChange} value={userdatas.userage} className="border-1 text-center"/>
        {editId==null?<button onClick={handleClick} className="border-1 p-1 text-center">Add Task</button>:<button onClick={handleUpdate}>Update Task</button>}
        
      </form>



      {arr.length==0?<p>No datas</p>:arr.map((e)=>(
        <div key={e.id}>
          <p>{e.username}</p>
          <p>{e.useremail}</p>
          <p>{e.userage}</p>
          <button onClick={()=>handleEdit(e)}>Edit</button>
          <button onClick={()=>handleDetele(e.id)}>Delete</button>
        </div>
      ))}
    </>
  );
};

export default App
