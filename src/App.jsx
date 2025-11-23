import { useState } from 'react'
import Quiz from './components/quiz';
import Results from './components/results';

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (

 
    <div className='container'>
      <h1>Dinosaur Quiz</h1>
      <Quiz/>
    </div>
    
  )
}

export default App
