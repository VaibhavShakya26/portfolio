
function About() {
  return (
    <section className="about section-container" id="about">
      <div className="about-heading">
        <p className="section-eyebrow">01 / ABOUT ME</p>

        <h2>
          A little about
          <br />
          <span>who I am.</span>
        </h2>
      </div>

      <div className="about-content">
        <p className="about-intro">
          I'm a developer who enjoys exploring technology,
          solving problems and turning ideas into practical
          digital experiences.
        </p>

        <p className="about-description">
          This is a placeholder introduction. Here we'll
          eventually talk about my academic background,
          technical interests, projects and the things that
          motivate me to keep learning.
        </p>

        <a href="#projects" className="about-link">
          Explore my projects <span>↗</span>
        </a>
      </div>

      <div className="about-highlights">
        <div className="highlight-item">
          <span className="highlight-number">01</span>
          <h3>Problem Solving</h3>
          <p>Enjoying logical challenges and finding solutions.</p>
        </div>

        <div className="highlight-item">
          <span className="highlight-number">02</span>
          <h3>Continuous Learning</h3>
          <p>Exploring new technologies and improving skills.</p>
        </div>

        <div className="highlight-item">
          <span className="highlight-number">03</span>
          <h3>Creative Thinking</h3>
          <p>Combining creativity with technical thinking.</p>
        </div>
      </div>
    </section>
  );
}

export default About;
