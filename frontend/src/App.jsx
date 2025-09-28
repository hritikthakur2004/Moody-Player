import { useState } from 'react'
import FacialExpression from './Components/FacialExpression'
import './App.css'
import Moodsongs from './Components/Moodsongs'

function App() {
    const [Songs, setSongs] = useState([
       
    ])
  

  return (
    <div className='main'>
     <FacialExpression setSongs = {setSongs}/>
     <Moodsongs Songs = {Songs}/>
    </div>
  )
}

export default App
