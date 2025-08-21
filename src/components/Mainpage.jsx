import React from 'react'

const Mainpage = (props ) => {
  return (
    <div className='mainpage' >
      <div><img src="/images/dicebg.png" width={500} alt="dicebackground" /></div>
      <div><h1>Fun Dice</h1>
            <button onClick={props.play} >Play now</button></div>
    </div>
  )
}

export default Mainpage
