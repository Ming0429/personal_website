import { CopyEmailToast } from './components/CopyEmailToast'
import { Navbar } from './components/Navbar'
import { useCopyEmail } from './lib/useCopyEmail'
import { useScrollReveal } from './lib/useScrollReveal'
import { Capabilities } from './sections/Capabilities'
import { CaseStudies } from './sections/CaseStudies'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'

function App() {
  const { copyEmail, message } = useCopyEmail()
  useScrollReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero onCopyEmail={copyEmail} />
        <CaseStudies />
        <Capabilities />
        <Experience />
        <Contact onCopyEmail={copyEmail} />
      </main>
      <CopyEmailToast message={message} />
    </>
  )
}

export default App
