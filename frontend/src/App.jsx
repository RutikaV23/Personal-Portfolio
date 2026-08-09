import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import Stats from './sections/Stats.jsx'
import About from './sections/About.jsx'
import TechStack from './sections/TechStack.jsx'
import Projects from './sections/Projects.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <TechStack />
        <Projects />
      </main>
    </>
  )
}

export default App
