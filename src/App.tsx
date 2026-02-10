import { useEffect, useState } from "react";
import { FaCode, FaTools, FaServer } from "react-icons/fa";
import { PiBracketsCurlyBold } from "react-icons/pi";


export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.getAttribute("data-section") || "");
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const sectionsList = [
    "hero",
    "about",
    "skills",
    "projects",
    "leadership",
    "contact",
  ];

  return (
    <div className="app">
      {/* ===== SCROLL INDICATOR ===== */}
      <nav className="scroll-indicator">
        {sectionsList.map((s) => (
          <span
            key={s}
            className={`indicator-dot ${activeSection === s ? "active" : ""}`}
          />
        ))}
      </nav>

      {/* ===== HERO ===== */}
      <section className="section hero" data-section="hero">
        <span className="hero-intro">Hello, my name is</span>
        <h1 className="hero-name">Jaike Jacob</h1>

        <p className="hero-specialty">
          I specialize in information technology with a strong foundation in
          software development and a business minor that allows me to bridge
          technical solutions with real-world organizational needs.
        </p>

        <a
          href="https://www.linkedin.com/in/jaike-jacob-72600636a"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin-button"
        >
          LinkedIn
        </a>

        <a href="#about" className="scroll-arrow">↓</a>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="about-editorial" id="about" data-section="about">
        <div className="about-animation">
          <div className="circle-wrapper">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className={`circles c${i + 1}`} />
            ))}
          </div>
        </div>

        <div className="about-content">
          <h2 className="about-title">About Me</h2>
          <p>
            I am an Information Technology major at the University of Central
            Florida with a minor in Business. My academic background combines
            software development, database systems, and IT integration.
          </p>
          <p>
            I am particularly interested in software-driven systems, IT
            infrastructure, and security fundamentals.
          </p>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="section skills" data-section="skills">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-grid">
        <div className="skill-card languages">
        <h3><FaCode /> Programming</h3>
        <div className="title-divider"></div>
            <ul>
              <li>Python</li>
              <li>C / C++</li>
              <li>JavaScript</li>
              <li>SQL</li>
            </ul>
          </div>

          <div className="skill-card tools">
         <h3><FaTools /> Tools</h3>
         <div className="title-divider"></div>

            <ul>
              <li>Git & GitHub</li>
              <li>VS Code</li>
              <li>MySQL</li>
              <li>Wireshark</li>
              <li>Microsoft Office</li>
            </ul>
          </div>

          <div className="skill-card concepts">
          <h3><PiBracketsCurlyBold /> IT Concepts</h3>
          <div className="title-divider"></div>

            <ul>
              <li>Database Design</li>
              <li>Network Security Basics</li>
              <li>IT Integration</li>
            </ul>
          </div>

          <div className="skill-card systems">
          <h3><FaServer /> Systems</h3>
          <div className="title-divider"></div>

            <ul>
              <li>IT Infrastructure</li>
              <li>Security Fundamentals</li>
              <li>System Integration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section className="section projects" data-section="projects">
        <h2 className="section-title">Projects</h2>
        <div className="project-card">
          <h3>Swipe n’ Snack App</h3>
          <p>A food recommendation prototype.</p>
        </div>
      </section>

      {/* ===== WHAT I HAVE TO OFFER ===== */}
      <section className="section leadership" data-section="leadership">
        <h2 className="section-title">What I Have to Offer</h2>

        <div className="offer-grid">
          <div className="leadership-item">
            <h3>Web Development</h3>
            <p>Modern, responsive, user-focused web applications.</p>
          </div>

          <div className="leadership-item">
            <h3>Data Science</h3>
            <p>Python & SQL analysis to support decision-making.</p>
          </div>

          <div className="leadership-item">
            <h3>Technical Leadership</h3>
            <p>Vice President of robotics team, leading execution.</p>
          </div>

          <div className="leadership-item">
            <h3>IT Skills</h3>
            <p>Networking, systems, and security fundamentals.</p>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ME ===== */}
      <section className="section contact" data-section="contact">
        <h2 className="section-title">Contact Me</h2>

        <div className="contact-card">
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:jaikej2020@gmail.com">
              jaikej2020@gmail.com
            </a>
          </p>

          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/jaike-jacob-72600636a"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/jaike-jacob
            </a>
          </p>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Jaike Jacob
      </footer>
    </div>
  );
}