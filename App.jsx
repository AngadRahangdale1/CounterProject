import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter,setCounter] = useState(19)

  // let counter = 15

  const addValue = () =>{
    if (counter < 20){
      setCounter(counter + 1)
    }
    else{
      setCounter(20)
    }
  }

  const removeValue = () =>{
    if(counter > 0){
      setCounter(counter - 1)
    }
    else{
      setCounter(0)
    }
  }

  const Upto20 = () => {
    setCounter()
  }

  return (
    <>
     <h1>Angad</h1>
     <h2>Counter value: {counter}</h2>

     <button onClick={addValue}>Add value {counter}</button>
     <br />
     <button onClick={removeValue}>Remove value {counter}</button>
     <br />
     <button onCLick={Upto20}>Upto20</button>
    </>
  )
}

export default App
