import React from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Features from './components/Features'
import Showroom from './components/Showroom'
import Team from './components/Team'
import WhyChoose from './components/WhyChoose'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#08070d] text-white relative">
      {/* Background Decorative Meshes */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>
      <div className="bg-glow bg-glow-3"></div>

      <Nav />
      
      <main className="main-content">
        <Hero />
        <Features />
        <Showroom />
        <Team />
        <WhyChoose />
        <Integrations />
        <Pricing />
        <CtaBanner />
      </main>

      <Footer />
    </div>
  )
}
