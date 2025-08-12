import { Component } from "react";
import EachIcon from "./components/EachIcon/index" 
import ErrorComponent from "./components/EachIcon/ErrorComponent";
import "./App.css"
const emojisList = [
  {
    id: 0,
    emojiName: 'Face with stuck out tongue',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-img.png',
  },
  {
    id: 1,
    emojiName: 'Face with head bandage',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-head-bandage-img.png',
  },
  {
    id: 2,
    emojiName: 'Face with hugs',
    emojiUrl: 'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
  },
  {
    id: 3,
    emojiName: 'Face with laughing',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-laughing-img.png',
  },
  {
    id: 4,
    emojiName: 'Laughing face with hand in front of mouth',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-laughing-with-hand-infront-mouth-img.png',
  },
  {
    id: 5,
    emojiName: 'Face with mask',
    emojiUrl: 'https://assets.ccbp.in/frontend/react-js/face-with-mask-img.png',
  },
  {
    id: 6,
    emojiName: 'Face with silence',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-silence-img.png',
  },
  {
    id: 7,
    emojiName: 'Face with stuck out tongue and winked eye',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-and-winking-eye-img.png',
  },
  {
    id: 8,
    emojiName: 'Grinning face with sweat',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/grinning-face-with-sweat-img.png',
  },
  {
    id: 9,
    emojiName: 'Smiling face with heart eyes',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/smiling-face-with-heart-eyes-img.png',
  },
  {
    id: 10,
    emojiName: 'Grinning face',
    emojiUrl: 'https://assets.ccbp.in/frontend/react-js/grinning-face-img.png',
  },
  {
    id: 11,
    emojiName: 'Smiling face with star eyes',
    emojiUrl:
      'https://assets.ccbp.in/frontend/react-js/smiling-face-with-star-eyes-img.png',
  },
]

class App extends Component {
  state = { prevId: [], currId: -1, error: false ,TopCount:0, score:0}
  updateTheStates = (value) => { 
    console.log(value)
    const { prevId} = this.state;
    if(prevId.length === 0){ 
      const {score , TopCount} = this.state
         this.setState({prevId:[...prevId , value]})
         if(score >= TopCount){
             const Duplicate = score + 1
            this.setState({TopCount:Duplicate}) 
            this.setState(prevState => ({score : prevState.score + 1}))
         } 
         else{
               this.setState(prevState => ({score : prevState.score + 1}))
         }
    }  
    else{
        const result = prevId.find(id => id === value)
        if(result){
          this.setState({error:true})
        }  
        else{  
              const {score , TopCount} = this.state 
           this.setState({prevId:[...prevId , value]})   
           if(score === 11){
             this.setState({error:true})
           }
             if(score >= TopCount){  
              const Duplicate = score + 1
            this.setState({TopCount:Duplicate}) 
            this.setState(prevState => ({score : prevState.score + 1}))
         } 
         else{
               this.setState(prevState => ({score : prevState.score + 1}))
         }
        }
    }
  }  
  playAgain =()=>{   
     console.log("play Again")
      this.setState({ score: 0,
    error: false,   // clear the error so main game shows again
    prevId: [],     // clear clicked emoji history
    currId: -1 }     // optional reset if you use it later})  
      )
  }
  render() {
    const { error , prevId,TopCount,score} = this.state; 
    const newArray =[...emojisList]
    for(let i = newArray.length - 1; i> 0 ;i--) 
    {
       const  j = Math.floor(Math.random() * (i+1));
       [newArray[i] , newArray[j]] = [newArray[j],newArray[i]]
    }  
    console.log(prevId ,error)
    return(
        error ? <ErrorComponent  playAgain={this.playAgain}  score={score}/> 
        : 
       <div>
        <header>
          <div className="imageContainer">
            <img className="logoImage" alt="emoji logo" src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png " />
            <h1>Emoji Game</h1>
          </div>
          <div className="subHeaderContainer">
            <p>Score: {score}</p>
            <p>Top Score: {TopCount}</p>
          </div>
        </header>
        <div className="imageMainContainer">
          {
            newArray.map(eachItem => {
              return <EachIcon updateTheStates={this.updateTheStates} key={eachItem.id} eachItem={eachItem} />
            })
          }
        </div>
       </div>
    )
  }
}
export default App;