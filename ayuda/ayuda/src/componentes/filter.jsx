import { useState } from 'react'
function Filter() {
 const [personas] = useState([{ id: 1, nombre: "Ana", edad: 17 },
 { id: 2, nombre: "Juan", edad: 20 },
 { id: 3, nombre: "Luis", edad: 25 },
 { id: 4, nombre: "Marta", edad: 15 }
]);
  const mayores = personas.filter(persona => persona.edad > 18)
  const menores = personas.filter(persona => persona.edad < 18)
  return (
      <>
      <h1>mayores de edad</h1>
      <ul>
        {mayores.map((personas) => (
          <li key={personas.id}>{"tiene "+ personas.edad +" años"}</li>
        ))}
        <h1>Menores de edad</h1>
        <ul>
            {menores.map((personas)=>(
               <li key={personas.id}>{"tiene "+ personas.edad +" años"}</li>
               ))}
          
        </ul>
      </ul>
      </>
    )
  }
  
  export default Filter