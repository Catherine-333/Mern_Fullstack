// import { useState } from "react"

import { useState } from "react"

// const App=()=>{
// const [mycourse,setMyCourse]=useState(["HTML","Css","Bootstrap","Tailwindcss"])


// const handleInsert=()=>{

// const copy=[...mycourse,"React","Js"]
// setMyCourse(copy)

// }

// return(<>
// <div>


// <input type="text" />
// <button onClick={handleInsert}>Insert</button>
//         {mycourse.map((e, i) => (
//           <p key={i}>{e}</p>
//         ))}
// </div>

// </>)
// }
// export default App



const App=()=>{

  const[mydata,setMyData]=useState(" ")
  const[store,setStore]=useState([])
  const[editId,setEditId]=useState(null)


  const handlechange=(e)=>{


    setMyData(e.target.value)
  }
  const handleclick=()=>{



    const copy=[...store,mydata]
  setStore(copy)
  }
  const handleEdit=(datas,items)=>{


    setMyData(datas)
    setEditId(items)
  }
return(<>

<div>

<input type="text" value={mydata}  onChange={handlechange}/>
<button onClick={handleclick}>Add Array Datas</button>


<div>
  <ul>
    {store.map((e,i)=>(
<>
<li key={i}>{e}</li>
<button onClick={()=>handleEdit(e,i)}>Edit</button>
<button onClick={()=>handleupdate(i)}>Update</button>
</>

    ))}
  </ul>
</div>


</div>



</>)



}
export default App