// import React,{ useState } from 'react';
// import "./Classname.css"

// const App = () => {
//   const[name,setName] = useState("");
//   const[msg,setMsg] = useState("");
//   const[type,setType] = useState("");
//   const handleCheck = () => {
//     if(name.trim() === ""){
//      setMsg("pleast enter yor name");
//      setType("error");
//     }
//     else
//     {
//       setMsg("Name looks good");
//       setType("success");
//     }
//   }

//   return (
//     <div>
//       <input type="text" placeholder="Enter your name" 
//       onChange={(e => setName(e.target.value))}/>
//       <button onClick={handleCheck}>Submit</button>
//       <h3>{msg && <p className = {type}>{msg}</p>}</h3>
//     </div>
   
//   )
// }

// export default App
import React,{  useState } from 'react';
import "./Classname.css";

const App = () => {
  const [state,setState] = useState(true);
  const handleChange = () => {
    setState(!state)

  }
  return (
    <div>
      <button className = {state === true ? "active" :"inactive"} onClick={handleChange} >{state===true ? "Active" : "Inactive"}</button>
    </div>
  )
}

export default App
