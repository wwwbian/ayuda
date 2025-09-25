import { useState } from 'react'
function Lista() {
 const [fruta, setFruta] = useState('')
 const [frutas, setFrutas] = useState([])

 const agregarFruta = () => {
   setFrutas([...frutas, fruta]) 
  setFruta('')
    
  }

    return (
      <>
   <input 
        type="text" 
        value={fruta} 
        onChange={(e) => setFruta(e.target.value)} 
         />

    <button onClick={agregarFruta}> ingresar</button>
    <ul>
        {frutas.map((frutax, index) => (
          <li key={index}>{frutax}</li>
        ))}
      </ul>

      </>
    )
  }
  
  export default Lista