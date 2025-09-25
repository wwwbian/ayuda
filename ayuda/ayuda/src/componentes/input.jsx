import { useState } from 'react'
function Input() {
const [input, setInput] = useState("");
 const [personas, setPersonas] = useState([]);


  return (
      <>
      <h1>{personas} </h1>
   <input type="text" 
      value={input} 
      onChange={(e) => setInput(e.target.value)} />
     

    <button onClick={() => setPersonas(input)}>
        ingresar
    </button>
      </>
    )
  }
  
  export default Input