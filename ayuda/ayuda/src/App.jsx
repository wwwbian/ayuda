import { useState, useEffect } from 'react'
import './App.css'
import Saludo from './componentes/saludo';
import Lista from './componentes/listaFrutas';
import Filter from './componentes/filter';
import Input from './componentes/input';
import Alerta from './componentes/alerta';
import CambiarColores from './componentes/colores';

function App() {
  const [count, setCount] = useState(0)
  const [styleObj, setStyleObj] = useState({ color: 'gray' });

 useEffect(() => {
    let color;
    if (count > 0) {
      color = { color:'green'};
    } else if (count < 0) {
      color = { color:'red'};
    } else {
      color ={color:'gray'};
      
    }
    setStyleObj(color);
  }, [count]);

  return (
    <>
     <Saludo nombre="Bian" edad ="18" />
     <Lista/>
     <Filter/>
     <Input/>
     <Alerta/>
     <CambiarColores/>
      <h1>Contador</h1>
      <h2 style={styleObj}> {count} </h2>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(0)}>resetear</button>
        <button onClick={() => setCount(count - 1)}>-1</button>
       
      </div>
    </>
  )
}

export default App
