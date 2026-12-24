
import { skillsData } from "../data/portfolioData";

function Skills() {
  return (
    <section className="skills section-container" id="skills">
      <div className="skills-header">
        <div>
          <p className="section-eyebrow">
            {skillsData.eyebrow}
          </p>

          <h2>
            {skillsData.heading[0]}
            <br />
            <span>{skillsData.heading[1]}</span>
          </h2>
        </div>

        <p className="skills-description">
          {skillsData.description}
        </p>
      </div>

      <div className="skills-grid">
        {skillsData.categories.map((category) => (
          <div className="skill-card" key={category.id}>
            <span className="skill-card-number">
              {String(category.id).padStart(2, "0")}
            </span>

            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
