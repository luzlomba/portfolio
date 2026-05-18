import { useState, useEffect } from 'react'

function Navbar() {
  const [active, setActive] = useState('hero') //guarda la parte que esta visible en ese momento


  useEffect(() => { //cuando se carga la pantalla...
    const sections = ['hero', 'about', 'experience', 'education', 'projects', 'skills', 'contact']

    const handleScroll = () => {
      sections.forEach(id => {
        const section = document.getElementById(id)
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActive(id)
          }
        }
      })
    }
    // se carga la escucha del scroll
    const contentEl = document.querySelector('.content')
    contentEl.addEventListener('scroll', handleScroll)
    // cuando la pantalla desaparece se elimina la escucha
    return () => contentEl.removeEventListener('scroll', handleScroll)
  }, []) //se va a agregar solo una sola vez

  return (
    <div className="sidebar-content">
      <div className="profile-pic"></div>
      <h2 className="sidebar-name">Luz Lombardi</h2>
      <p className="sidebar-title">Estudiante de programación</p>
      <nav>
        <ul className="nav-links">
          <li><a href="#hero" className={active === 'hero' ? 'active' : ''}>Inicio</a></li>
          <li><a href="#about" className={active === 'about' ? 'active' : ''}>Sobre mí</a></li>
          <li><a href="#experience" className={active === 'experience' ? 'active' : ''}>Experiencia</a></li>
          <li><a href="#education" className={active === 'education' ? 'active' : ''}>Educación</a></li>
          <li><a href="#projects" className={active === 'projects' ? 'active' : ''}>Proyectos</a></li>
          <li><a href="#skills" className={active === 'skills' ? 'active' : ''}>Habilidades</a></li>
          <li><a href="#contact" className={active === 'contact' ? 'active' : ''}>Contacto</a></li>
        </ul>
      </nav>
        <div className="sidebar-social">
          <a href="#" target="_blank"><i className="fab fa-github"></i></a>
          <a href="#" target="_blank"><i className="fab fa-linkedin"></i></a>
          <a href="#" target="_blank"><i className="fab fa-instagram"></i></a>
        </div>
    </div>
  )
}

export default Navbar