import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Experience from './components/Experience'
import Education from './components/Education'

function App() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <Navbar />
      </aside>
      <main className="content">
      <div className="content-inner">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
      </main>
    </div>
  )
}

export default App
