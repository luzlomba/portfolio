import { skills } from '../data/data'

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <p key={skill.id} className="skill-tag">{skill.name}</p>
        ))}
      </div>
    </section>
  )
}

export default Skills