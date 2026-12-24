import { aboutData } from "../data/portfolioData";

function About() {
  return (
    <section className="about section-container" id="about">
      <div className="about-heading">
        <p className="section-eyebrow">
          {aboutData.eyebrow}
        </p>

        <h2>
          {aboutData.heading[0]}
          <br />
          <span>{aboutData.heading[1]}</span>
        </h2>
      </div>

      <div className="about-content">
        <p className="about-intro">
          {aboutData.introduction}
        </p>

        <p className="about-description">
          {aboutData.description}
        </p>

        <a href="#projects" className="about-link">
          Explore my projects <span>↗</span>
        </a>
      </div>

      <div className="about-highlights">
        {aboutData.highlights.map((item) => (
          <div className="highlight-item" key={item.id}>
            <span className="highlight-number">
              {String(item.id).padStart(2, "0")}
            </span>

            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;