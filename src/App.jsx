
import React, { useContext } from 'react'
import './App.css'
import VA from './assets/ai.png'
import { RiMicAiLine } from "react-icons/ri";
import { datacontext } from './context/UserContext'
import speakimg from './assets/speak.gif'
import aiimgg from './assets/aiVoice.gif'

function App() {
  const { recognition,speaking, setSpeaking,reco,setReco,response, setResponse } = useContext(datacontext);
  return (
    <div className='main'>
      <img src={VA} alt="" id='friday' />
      <span>I'm Friday, Your Advance Virtual Assistant</span>


      {!speaking?<button onClick={()=>{
        setReco("Listening...")
        setResponse(false)
        setSpeaking(true) 
        recognition.start()}}>Click here <RiMicAiLine /></button>
    :
    <div className='response'> 
    {!response?
    <img src={speakimg} alt=""  id='speak'/>
    :
    <img src={aiimgg} alt=""  id='aiimg'/>}
      
      <p>{reco}</p>
      </div>}


      </div>
      
  )
}

export default App;