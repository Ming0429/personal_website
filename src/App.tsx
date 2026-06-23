import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <section id="about" className="min-h-screen" />
        <section id="contact" className="min-h-screen" />
      </main>
    </>
  )
}

export default App
