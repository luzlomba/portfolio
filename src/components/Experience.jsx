import { experience } from '../data/data'

function Experience() {
  return (
    <section id="experience">
      <h2>Experiencia</h2>
      {experience.map((exp) => (
        <div key={exp.id} className="experience-card">
          <h3>{exp.role}</h3>
          <p className="company">{exp.company}</p>
          <ul>
            {exp.tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Experience