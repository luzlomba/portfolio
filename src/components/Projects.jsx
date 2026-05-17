import { projects } from '../data/data'

function Projects() {
  return (
    <section id="projects">
      <h2>Proyectos</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank">Ver proyecto</a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects