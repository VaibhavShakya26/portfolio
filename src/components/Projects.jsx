
import { projectsData } from "../data/portfolioData";

function Projects() {
  return (
    <section className="projects section-container" id="projects">
      <p className="section-eyebrow">{projectsData.eyebrow}</p>

      <div className="projects-content">
        <div>
          <h2>
            {projectsData.heading[0]}
            <br />
            <span>{projectsData.heading[1]}</span>
          </h2>

          <p>{projectsData.description}</p>
        </div>

        {projectsData.projects.length === 0 ? (
          <div className="projects-placeholder">
            <span className="placeholder-symbol">
              {projectsData.placeholder.symbol}
            </span>

            <span>{projectsData.placeholder.title}</span>
            <span>{projectsData.placeholder.subtitle}</span>
          </div>
        ) : (
          <div className="projects-list">
            {projectsData.projects.map((project) => (
              <article className="project-card" key={project.id}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
