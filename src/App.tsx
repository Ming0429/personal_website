import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="projects" className="min-h-screen" />
        <section id="about" className="min-h-screen" />
        <section id="contact" className="min-h-screen" />
      </main>
    </>
  )
}

export default App
