import { education } from '../data/data'

function Education() {
  return (
    <section id="education">
      <h2>Educación</h2>
      {education.map((edu) => (
        <div key={edu.id} className="education-card">
            <h3>{edu.title}</h3>
            <p>{edu.institution}</p>
            <p>{edu.status}</p>
        </div>
      ))}
    </section>
  )
}

export default Education