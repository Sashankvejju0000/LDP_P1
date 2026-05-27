import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Sanctuary from './components/Sanctuary'
import Properties from './components/Properties'
import Services from './components/Services'
import CtaBanner from './components/CtaBanner'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#23221F] relative">
      <Nav />
      
      <main className="main-content">
        <Hero />
        <About />
        <Sanctuary />
        <Properties />
        <Services />
        <CtaBanner />
      </main>

      <Footer />
    </div>
  )
}
