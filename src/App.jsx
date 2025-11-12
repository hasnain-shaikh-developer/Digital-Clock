import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())
  
  useEffect (() => {
    const interval = setInterval (() =>{
      setTime(new Date().toLocaleTimeString())
    },1000);
    return () => clearInterval(interval)
  },[])

  return (
    <>
    <h1>Digital Clock</h1>
  <h2>{time}</h2>
    </>
  )
}

export default App

