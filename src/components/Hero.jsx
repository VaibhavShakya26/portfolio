function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          Building digital
          <br />
          experiences with
          <br />
          <span>purpose.</span>
        </h1>

        <p className="hero-description">
          Hi, I'm Vaibhav — a Computer Science graduate
          interested in software development, problem
          solving and building useful digital products.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="#about" className="secondary-button">
            More About Me
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-card">
          <span className="card-number">01 / INTRODUCTION</span>

          <div className="monogram">VS<span>.</span></div>

          <div className="card-bottom">
            <span>DEVELOPER</span>
            <span>INDIA · 2026</span>
          </div>
        </div>

        <div className="floating-label">
          <span>✳</span> Curious by nature.
        </div>
      </div>
    </section>
  );
}

export default Hero;