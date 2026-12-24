
import { contactData } from "../data/portfolioData";

function Contact() {
  return (
    <section className="contact section-container" id="contact">
      <p className="section-eyebrow">
        {contactData.eyebrow}
      </p>

      <div className="contact-content">
        <h2>
          {contactData.heading[0]}
          <br />
          <span>{contactData.heading[1]}</span>
        </h2>

        <p className="contact-description">
          {contactData.description}
        </p>

        <a
          href={`mailto:${contactData.email}`}
          className="contact-email"
        >
          {contactData.email}
          <span>↗</span>
        </a>
      </div>

      <div className="contact-bottom">
  <div className="social-links">
    {contactData.socialLinks.map((link) => (
      <a
        key={link.id}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {link.name} ↗
      </a>
    ))}
  </div>

  <div className="footer-info">
    <p>{contactData.footerText}</p>
    <p>{contactData.copyright}</p>
  </div>
</div>
    </section>
  );
}

export default Contact;
