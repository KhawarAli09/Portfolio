import { useEffect, useState } from "react";

import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

import {
  Mail,
  ArrowUpRight,
  Download,
  Sun,
  Moon,
} from "lucide-react";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Dark mode is the default. The user's choice is saved in localStorage.
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );

    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          Khawar<span>.</span>
        </div>

        <div className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode((current) => !current)}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
            title={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="#contact" className="nav-button">
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span></span>
            Available for opportunities
          </div>

          <p className="greeting">HELLO, I'M KHAWAR ALI</p>

          <h1>
            AI & Computer
            <br />
            <span>Vision Developer</span>
          </h1>

          <p className="description">
            Building intelligent applications using Computer Vision,
            Machine Learning, and modern AI technologies.
            Passionate about turning innovative ideas into practical solutions.
          </p>

          <div className="hero-buttons">
            <a
              href="https://drive.google.com/file/d/1tagKbjiv7q2J3x6mqLt6UiRZ_zs_DKuF/view?usp=sharingK"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              <Download size={18} />
              View CV
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/khawarali09"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <SiGithub size={20} />
            </a>

            <a
              href="https://linkedin.com/in/khawar-ali-7231b6389/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>

            <a href="mailto:khawarali5491@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-photo">
            <img src="/profile.jpg" alt="Profile photo" />
          </div>

          <div className="floating-card">
            <strong>AI / CV</strong>
            <span>Computer Vision</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="section-heading">
          <span>GET TO KNOW ME</span>
          <h2>About Me</h2>
          <p>
            Passionate about building intelligent solutions
            through technology and innovation.
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Turning Ideas Into Intelligent Solutions</h3>

            <p>
              I am a Computer Science student at Sir Syed CASE
              Institute of Technology, Islamabad, with a strong
              interest in Artificial Intelligence and Computer Vision.
            </p>

            <p>
              I have completed a three-month onsite internship
              in AI and Computer Vision, where I gained practical
              experience working with computer vision technologies.
            </p>

            <p>
              I enjoy developing practical AI applications,
              experimenting with machine learning models, and
              solving real-world problems through technology.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <h3>BSCS</h3>
              <p>Computer Science</p>
              <span>Education</span>
            </div>

            <div className="about-card">
              <h3>3 Months</h3>
              <p>Onsite Internship</p>
              <span>AI / Computer Vision</span>
            </div>

            <div className="about-card">
              <h3>AI & CV</h3>
              <p>Technical Focus</p>
              <span>Development & Learning</span>
            </div>

            <div className="about-card">
              <h3>Projects</h3>
              <p>Practical Development</p>
              <span>Hands-on Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <div className="section-heading">
          <span>WHAT I WORK WITH</span>
          <h2>Technical Skills</h2>
          <p>
            Technologies and tools I use to build AI applications
            and software solutions.
          </p>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming</h3>
            <div className="skill-list">
              <span>Python</span>
              <span>C++</span>
              <span>JavaScript</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>AI & Computer Vision</h3>
            <div className="skill-list">
              <span>Machine Learning</span>
              <span>YOLO</span>
              <span>OpenCV</span>
              <span>Model Fine-tuning</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Backend Development</h3>
            <div className="skill-list">
              <span>Python</span>
              <span>FastAPI</span>
              <span>REST APIs</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Web Development</h3>
            <div className="skill-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>React</span>
              <span>Vite</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Databases & Tools</h3>
            <div className="skill-list">
              <span>SQL</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Development Environment</h3>
            <div className="skill-list">
              <span>Linux</span>
              <span>Windows</span>
              <span>RunPod</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <div className="section-heading">
          <span>WHAT I'VE BUILT</span>
          <h2>Featured Projects</h2>
          <p>
            A selection of projects demonstrating my work in AI,
            computer vision, and software development.
          </p>
        </div>

        <div className="projects-grid">
          {/* Project 1 */}
          <div className="project-card">
            <div className="project-number">01</div>
            <div className="project-content">
              <span className="project-category">Computer Vision</span>
              <h3>License Plate Detection & Recognition</h3>
              <p>
                A computer vision project that detects vehicle
                number plates and reads the characters from them.
              </p>
              <div className="project-tech">
                <span>Python</span>
                <span>Computer Vision</span>
                <span>OCR</span>
              </div>
              <div className="project-links">
                <a
                  href="https://github.com/KhawarAli09/license-plate-detection"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <span>↗</span>
                </a>
                <a
                  href="https://license-plate-detection-4ge7nskouecusqvmwzaf7q.streamlit.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <div className="project-number">02</div>
            <div className="project-content">
              <span className="project-category">Artificial Intelligence</span>
              <h3>SpamShield AI</h3>
              <p>
                An AI-based system that analyzes emails and
                identifies whether they are spam or legitimate.
              </p>
              <div className="project-tech">
                <span>Python</span>
                <span>AI</span>
                <span>Email Classification</span>
              </div>
              <div className="project-links">
                <a
                  href="https://github.com/KhawarAli09/SpamShield-AI"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <span>↗</span>
                </a>
                <a
                  href="https://spamshield-ai-jj5fcibhbfsjwdsnh5ttry.streamlit.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <div className="project-number">03</div>
            <div className="project-content">
              <span className="project-category">Vision Language Model</span>
              <h3>Moondream Food Classifier</h3>
              <p>
                A fine-tuned vision-language model that
                recognizes and classifies food images.
              </p>
              <div className="project-tech">
                <span>Python</span>
                <span>Moondream</span>
                <span>FastAPI</span>
              </div>
              <div className="project-links">
                <a
                  href="https://github.com/KhawarAli09/Pakistani-food-classifier"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <span>↗</span>
                </a>
                <a
                  href="https://vlm-pakistani-food-classifier-09.streamlit.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Project 4 */}
          <div className="project-card">
            <div className="project-number">04</div>
            <div className="project-content">
              <span className="project-category">Web Engineering Project</span>
              <h3>AI CV Analyzer</h3>
              <p>
                A semester project designed to analyze CVs
                and help users understand their resumes.
              </p>
              <div className="project-tech">
                <span>Web Development</span>
                <span>AI Integration</span>
              </div>
              <div className="project-links">
                <a
                  href="https://github.com/KhawarAli09/AI-CV-Analyzer"
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-heading">
          <span>LET'S CONNECT</span>
          <h2>Get In Touch</h2>
          <p>
            Have an opportunity, project idea, or question?
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's work together</h3>

            <p>
              I'm interested in computer vision projects,
              software development opportunities, and
              connecting with people working on interesting technology.
            </p>

            <a
              href="mailto:khawarali5491@gmail.com"
              className="contact-email"
            >
              <Mail size={20} />
              khawarali5491@gmail.com
            </a>

            <div className="contact-socials">
              <a
                href="https://github.com/khawarali09"
                target="_blank"
                rel="noreferrer"
              >
                <SiGithub size={22} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/khawar-ali-7231b6389/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin size={22} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-note">
            <span>OPEN TO OPPORTUNITIES</span>

            <h3>Let's start a conversation.</h3>

            <p>
              Whether it's a job opportunity, freelance project,
              or technical discussion, I'd be happy to hear from you.
            </p>

            <a
              href="mailto:khawarali5491@gmail.com"
              className="primary-button"
            >
              Email Me <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">
            Khawar Ali<span>.</span>
          </div>

          <p>
            Building intelligent solutions through Computer Vision
            and modern technology.
          </p>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-bottom">
            <p>© 2026 Khawar Ali. All rights reserved.</p>
            <p>Built with React & passion for technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
