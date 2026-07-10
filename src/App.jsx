import AnimatedBackground from './components/AnimatedBackground'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Guarantees from './components/Guarantees'
import About from './components/About'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import FAQ from './components/FAQ'
import WhatsAppFloat from './components/WhatsAppFloat'
import Services from './components/Services'
import Maintenance from './components/Maintenance'
import TechStack from './components/TechStack'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#042C53] to-[#0C447C] relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Nav />
        <Hero />
        <Guarantees />
        <About />
        <Projects />
        <Testimonials />
        <Process />
        <Services />
        <Maintenance />
        <TechStack />
        <FAQ />
        <CTA />
        <Footer />
      </div>
      <WhatsAppFloat />
    </div>
  )
}

export default App
