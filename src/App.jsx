import { useRef, useState } from 'react'
import './App.css'

function App() {
  // const [inputValue, setInputValue] = useState("") 
  let inputValue = useRef("")

  console.log(inputValue.current);
  

  return (
    <>
      <input type="text" onChange={(e)=> inputValue.current = e.target.value}/>
    </>
  )
}

export default App
