import './App.css'
import Mainpage from './components/Mainpage'
import Game from './components/Game'
import { useState } from 'react'
function App() {

  const [play,setplay] = useState(true)
  function Play(){
    setplay(false)
  }

  return (
    <>
     {  play  ? <Mainpage play={Play} ></Mainpage>: <Game ></Game> } 
    </>
  )
}

export default App
