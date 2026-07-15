import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="work" className="section-shell" />
        <section id="capabilities" className="section-shell" />
        <section id="experience" className="section-shell" />
        <section id="contact" className="section-shell" />
      </main>
    </>
  )
}

export default App
