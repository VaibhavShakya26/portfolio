
import { artData } from "../data/portfolioData";

function Art() {
  return (
    <section className="art section-container" id="art">
      <div className="art-header">
        <div>
          <p className="section-eyebrow">{artData.eyebrow}</p>

          <h2>
            {artData.heading[0]}
            <br />
            <span>{artData.heading[1]}</span>
          </h2>
        </div>

        <p className="art-description">
          {artData.description}
        </p>
      </div>

      <div className="art-grid">
        {artData.items.map((item) => (
          <article className="art-card" key={item.id}>
            <div className="art-image-placeholder">
              {item.image ? (
                <img src={item.image} alt={item.title} />
              ) : (
                <span>Artwork {String(item.id).padStart(2, "0")}</span>
              )}
            </div>

            <div className="art-card-info">
              <div>
                <h3>{item.title}</h3>
                <p>{item.type}</p>
              </div>

              <span className="art-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>

      <p className="art-note">{artData.note}</p>
    </section>
  );
}

export default Art;
