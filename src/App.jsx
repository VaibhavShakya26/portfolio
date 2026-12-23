import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section id="about" className="placeholder-section">
          <p>ABOUT SECTION — COMING SOON</p>
        </section>

        <section id="skills" className="placeholder-section">
          <p>SKILLS SECTION — COMING SOON</p>
        </section>

        <section id="projects" className="placeholder-section">
          <p>PROJECTS SECTION — COMING SOON</p>
        </section>

        <section id="contact" className="placeholder-section">
          <p>CONTACT SECTION — COMING SOON</p>
        </section>
      </main>
    </>
  );
}

export default App;