import  { useEffect, useState } from 'react'

const Game = () => {

  const [score,setScore] = useState(2)
  const [slecteddice, setselecteddice] = useState(0)
  const [randomNum,setRandomNum] = useState(1)
  const [instructions,setInstructions] = useState("How to play");
  const [hidebt,sethidebt]= useState("Show")
  const arr = [1,2,3,4,5,6]

  function GameMec(){
    if(slecteddice == randomNum){
      setScore(score+slecteddice)
    }
    else{
      setScore(score-2)
    }
  }
  function createRandomNum(){
    setRandomNum(Math.floor(Math.random() * (6 - 1 + 1)) + 1)
  }
  function selectDice(value){
    setselecteddice(value);
  }
  useEffect(()=>{
    GameMec()
  },[randomNum])
  const Reset = () => {
    setScore(0)
  };
  function HowPlay(){
    if(hidebt == "Show"){
    setInstructions("some important rules: Sorry I forgot 🥲 ")
    sethidebt("Hide")
  }
  else{
    setInstructions("How to play ")
    sethidebt("Show")
  }
  }


  return (
    <div className='game'>

      <div className='gamenav' >
        <h1>Score:<span>{score}</span></h1>
        <div className='gamenav2' >
            <p>Your selected number is: <span> {slecteddice}</span></p>
        {
          arr.map((value,index)=>{
            return   <div className='box' key={index} onClick={()=> selectDice(value)} >{value}</div>
          })
        }
        </div>
      </div>

    <div className="dice">
        <img onClick={createRandomNum } src={`/images/dice-${randomNum}.png`} width={300} alt="dice-1" />
        <h3>Click dice to play <button onClick={Reset}>Reset</button> </h3>
        <h3> <main>{instructions}</main><button onClick={HowPlay}>{hidebt}</button></h3>
    </div>

    </div>
  )
}

export default Game



