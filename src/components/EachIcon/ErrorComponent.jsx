import React from 'react'
import "../../App.css"
const ErrorComponent = ({score,playAgain}) => {   
  console.log(playAgain)
  return (
    score === 12 ? 
     <div>  
         <h1>You win</h1>  
         <p>score: {score} / 12</p> 
         <button onClick={() => playAgain()} >Play Again</button>
         <img className='lossImage' alt='image Loss' src="https://assets.ccbp.in/frontend/react-js/won-game-img.png"/>
    </div> 
    :  <div>  
         <h1>You Loss</h1>  
         <p>score: {score} / 12</p> 
         <button onClick={() => playAgain()} >Play Again</button>
         <img className='lossImage' alt='image Loss' src="https://assets.ccbp.in/frontend/react-js/lose-game-img.png"/>
    </div>
  )
}
export default ErrorComponent