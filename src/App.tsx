import { Navbar } from './components/Navbar'
import { Capabilities } from './sections/Capabilities'
import { CaseStudies } from './sections/CaseStudies'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CaseStudies />
        <Capabilities />
        <Experience />
        <Contact />
      </main>
    </>
  )
}

export default App
