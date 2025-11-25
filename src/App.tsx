import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <HeroSection />
    </>
  )
}
