import AnimatedBackground from './components/AnimatedBackground'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import TechStack from './components/TechStack'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#042C53] to-[#0C447C] relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Hero />
        <About />
        <Services />
        <TechStack />
        <CTA />
        <Footer />
      </div>
    </div>
  )
}

export default App
