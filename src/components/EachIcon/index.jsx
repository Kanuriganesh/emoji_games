import React from 'react'
import "../../App.css"
const index = ({eachItem ,updateTheStates}) => {  
    const {emojiName, emojiUrl} = eachItem
  return (
    <div className='imageCard' onClick={()=>updateTheStates(eachItem.id)}>
         <img className='imgaeElement'  src={emojiUrl} alt={emojiName}/>
    </div>
  )
}
export default index