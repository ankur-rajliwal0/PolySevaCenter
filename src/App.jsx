import React from 'react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Components/About'
import Services from './Components/Services'
import WhyChooseUs from './Components/WhyChooseUs'
import Process from './Components/Process'
import Testimonials from './Components/Testimonials'
import Contact from './Components/Contact'
import Footer from './Components/Footer'

function App() {
  return (
    <>
      <Navbar/>
      <Hero/>
      <About/>
      <Services/>
      <Process/>
      <WhyChooseUs/>
      <Testimonials/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App
