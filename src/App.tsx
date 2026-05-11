import { useState } from 'react'
import SmartCounter from './SmartCounter.tsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SmartCounter></SmartCounter>
    </>
  )
}

export default App
