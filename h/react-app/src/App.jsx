import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Spline from '@splinetool/react-spline/next';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <main>
      <Spline
        scene="https://prod.spline.design/UFH6nEwocF15rHSC/scene.splinecode" 
      />
    </main>



    </>
  )
}

export default App
