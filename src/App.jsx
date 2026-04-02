import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import Container from './components/container'
import Hero from './components/Hero'
import heroImg from './assets/hero-ui-v6.webp'

function App() {
  const [isLineGlowing, setIsLineGlowing] = useState(false)

  useEffect(() => {
    if (!isLineGlowing) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setIsLineGlowing(false)
    }, 1200)

    return () => window.clearTimeout(timer)
  }, [isLineGlowing])

  const handleGetStartedClick = () => {
    setIsLineGlowing(false)
    window.requestAnimationFrame(() => {
      setIsLineGlowing(true)
    })
  }

  return (
    <>
    <div className='flex flex-col items-center h-screen relative  [--background-width:308.4%] lg:[--background-width:198.96%] [background:radial-gradient(var(--background-width)_100%_at_50%_0%,#FFF_6.32%,#E0F0FF_29.28%,#E7EFFD_68.68%,#FFF_100%)]'>
      <div
        className={`glow-line absolute inset-y-0 left-60 z-10 w-px bg-linear-to-b from-blue-100 via-blue-200 to-transparent ${isLineGlowing ? 'glow-line-active' : ''}`}
      />
      <div
        className={`glow-line absolute inset-y-0 right-60 z-10 w-px bg-linear-to-b from-blue-100 via-blue-200 to-transparent ${isLineGlowing ? 'glow-line-active' : ''}`}
      />

      <Container >
        <Navbar />
        <Hero onGetStartedClick={handleGetStartedClick} />
      </Container>
      <div className='relative w-full mt-4'>
        <div className={`glow-line h-px w-full bg-linear-to-r from-blue-100 via-blue-200 to-transparent ${isLineGlowing ? 'glow-line-active' : ''}`} />
        <img src={heroImg} alt=""  width={800} height={800} className='max-w-7xl mx-auto shadow-xl mask-b-from-40% object-fill'/>
        </div>
      </div>
    </>
  )
}

export default App
