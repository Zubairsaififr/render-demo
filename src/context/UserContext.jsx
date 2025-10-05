import React, {  createContext, useState } from 'react'
import run from '../gemini';
export const datacontext = createContext()

function UserContext({ children }) {

    let [speaking, setSpeaking] = useState(false)
    let [reco, setReco] = useState("Listening...")
    let [response, setResponse] = useState(false)
    function speak(text){
        let text_speak = new SpeechSynthesisUtterance(text)
        text_speak.volume = 1;
        text_speak.rate = 1;
        text_speak.pitch = 1;
        text_speak.lang = 'en-hi';
        window.speechSynthesis.speak(text_speak);
        

    }
async function aiResponse(prompt){
   let text=  await run(prompt)
   let newText = text.split("**") &&text.split("*") && text.replace("google", "Zubair")&& text.replace("Google", "Zubair")
   setReco(newText)
    speak(newText)
    setResponse(true)
    setTimeout(()=>{
         setSpeaking(false)

    },8000)
   


    }
let speechRecognition= window.speechRecognition || window.webkitSpeechRecognition;

let recognition = new speechRecognition();
recognition.onresult=(e)=>{
   let currentIndex =e.resultIndex
   let transcript = e.results[currentIndex][0].transcript
    setReco(transcript)
    takeCommand(transcript.toLowerCase())
   
}
function takeCommand(command){
    if(command.includes("open") && command.includes("youtube")){
        window.open("https://www.youtube.com/", "_blank");
        speak("Opening YouTube for you")
        setResponse(true)
        setReco("Opening YouTube for you")
        setTimeout(()=>{
         setSpeaking(false)

    },6000)
    }
    else if(command.includes("open") && command.includes("google")){
        window.open("https://www.google.com/", "_blank");
        speak("Opening google for you")
        setResponse(true)
        setReco("Opening google for you")
        setTimeout(()=>{
         setSpeaking(false)

    },6000)}
     else if(command.includes("open") && command.includes("facebook")){
        window.open("https://www.facebook.com/", "_blank");
        speak("Opening facebook for you")
        setResponse(true)
        setReco("Opening facebook for you")
        setTimeout(()=>{
         setSpeaking(false)

    },6000)}
     else if(command.includes("open") && command.includes("instagram")){
        window.open("https://www.instagram.com/", "_blank");
        speak("Opening instagram for you")
        setResponse(true)
        setReco("Opening instagram for you")
        setTimeout(()=>{
         setSpeaking(false)

    },6000)}
    else if(command.includes("time")){
        let time = new Date().toLocaleString(undefined,{
            hour: "numeric", minute: "numeric", second: "numeric"
        })
        speak(time)
        setResponse(true)
        setReco(time)
        setTimeout(()=>{
         setSpeaking(false)

    },6000)
        

    }
    else if(command.includes("date")){
        let date = new Date().toLocaleString(undefined,{
            day: "numeric", month: "short", year: "numeric"
        })
        speak(date)
        setResponse(true)
        setReco(date)
        setTimeout(()=>{
         setSpeaking(false)

    },6000)
    }
    else{
        aiResponse(command)
    }
}
    let value ={
        recognition,
        speaking, setSpeaking,
        reco, setReco,
        response, setResponse
       

    }
  return (
    <div>
        <datacontext.Provider value={value}>
        {children}
        </datacontext.Provider>
        
    </div>
  )
}

export default UserContext