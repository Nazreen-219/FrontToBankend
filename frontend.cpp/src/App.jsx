import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [jokes , setjokes] = useState([])

  useEffect(()=>{
     axios.get('/jokes')
    .then((response)=>{
       setjokes(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
      
})


  return (
    <>
      <h1>Frontend Connecting to the Backend</h1>
      <p className="">JOKES: {jokes.length}</p>
      {/* //for list of jokes , API request for get jokes in frontend we will use axios */}
      {
        jokes.map((joke , index)=>(
          <div key = {joke.id}>
            <h1>{joke.title}</h1>
            <p>{joke.description}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
