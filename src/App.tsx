import { Navbar } from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="hero" className="min-h-screen" />
        <section id="projects" className="min-h-screen" />
        <section id="about" className="min-h-screen" />
        <section id="contact" className="min-h-screen" />
      </main>
    </>
  )
}

export default App
