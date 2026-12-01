import profilePhoto from "../Talaphoto.jpg";
import cv from "../Tala_AlOqaily_CV_3.docx";
import vulnerabilitiesImage from "../vulnirabilites.jpg";
import cybersecurityImage from "../Cybersecurity.webp";
import dataAnalysisImage from "../data analysis.png";
import comingSoonImage from "../projectvul.jpg";

const aboutItems = [
  {
    icon: "fa-book-atlas",
    title: "Cyber Security Degree",
    description:
      "I have a Bachelor's degree in Cyber Security from Al al-Bayt University. My studies covered network security, cryptography, ethical hacking, and security risk assessment.",
  },
  {
    icon: "fa-user-secret",
    title: "Full Stack Development",
    description:
      "I completed training at Orange Digital Academy in Full Stack PHP/Laravel, gaining practical experience in programming, databases, and building web applications.",
  },
  {
    icon: "fa-square-poll-vertical",
    title: "Skills & Certifications",
    description:
      "Cybersecurity, network security, Python, C++, PHP, Laravel, SQL, and data analysis. I bring communication, teamwork, problem-solving, and a willingness to learn.",
  },
];

const projects = [
  {
    image: vulnerabilitiesImage,
    imageAlt: "Security vulnerabilities project",
    category: "Script Writing",
    title: "Security Vulnerabilities Website",
    description:
      "An interactive platform for learning about common web security vulnerabilities in a safe, hands-on environment.",
    url: "https://github.com/talaaloqaili-arch/Security-Vulnerabilites",
  },
  {
    image: cybersecurityImage,
    imageAlt: "Cybersecurity project",
    category: "Cyber Security",
    title: "Network Security Scanner",
    description:
      "A project concept for scanning local network devices and identifying common misconfigurations.",
    url: "#",
  },
  {
    image: dataAnalysisImage,
    imageAlt: "Data analysis dashboard",
    category: "Data Analysis",
    title: "Data Analysis Dashboard",
    description:
      "A Power BI dashboard concept that turns raw datasets into clear, actionable business insights.",
    url: "#",
  },
  {
    image: comingSoonImage,
    imageAlt: "Upcoming project",
    category: "Coming Soon",
    title: "New Project",
    description: "More projects will be added soon.",
    url: "#",
  },
];

function SocialLinks({ footer = false }) {
  return (
    <div className="social-icons">
      <a
        href="https://www.linkedin.com/in/tala-al-oqaili-a480272ab/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
      </a>
      <a
        href="https://github.com/talaaloqaili-arch"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <i className="fa-brands fa-github" aria-hidden="true"></i>
      </a>
      {footer && (
        <a href="#" aria-label="X">
          <i className="fa-brands fa-square-x-twitter" aria-hidden="true"></i>
        </a>
      )}
    </div>
  );
}

function Header() {
  return (
    <header>
      <a href="#home" className="logo">
        Tala
      </a>
      <input type="checkbox" id="nav-toggle" className="nav-toggle" />
      <label htmlFor="nav-toggle" className="nav-burger" aria-label="Open menu">
        <span></span>
        <span></span>
        <span></span>
      </label>
      <nav className="navigation">
        <a href="#home">Home</a>
        <a href="#about">About Me</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="main" id="home">
          <div className="main-copy">
            <p className="eyebrow">
              Full Stack Developer &middot; Based in Amman, Jordan
            </p>
            <h1>
              Hello, I&apos;m Tala
              <span>Full Stack Developer</span>
            </h1>
            <h3>
              I build life-changing websites, backed by a Cyber Security
              background.
            </h3>
            <div className="hero-actions">
              <a href={cv} className="btn" download>
                <i className="fa-solid fa-download" aria-hidden="true"></i>
                Download CV
              </a>
              <a href="#projects" className="btn btn-outline">
                View My Work
              </a>
            </div>
            <SocialLinks />
          </div>
          <div className="main-art">
            <div className="main-blob"></div>
            <img
              src={profilePhoto}
              alt="Tala Oqaili"
              className="profile-img"
            />
          </div>
        </section>

        <section className="cards" id="about">
          <h2 className="title">About Me</h2>
          <p className="subtitle">
            My education, certifications, and the skills I bring to every
            project.
          </p>
          <div className="content">
            {aboutItems.map((item) => (
              <article className="card" key={item.title}>
                <div className="icon">
                  <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
                </div>
                <div className="info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="projects">
          <h2 className="title">Projects</h2>
          <p className="subtitle">
            A selection of what I&apos;ve been building and learning.
          </p>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-image">
                  <img src={project.image} alt={project.imageAlt} />
                </div>
                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <a
                    href={project.url}
                    target={project.url === "#" ? undefined : "_blank"}
                    rel={project.url === "#" ? undefined : "noreferrer"}
                    className="more-details"
                  >
                    More Details{" "}
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      aria-hidden="true"
                    ></i>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <h2 className="title">Contact Me</h2>
          <p className="subtitle">
            Have a project in mind or just want to say hi? Reach out.
          </p>
          <div className="contact-wrap">
            <div className="contact-info">
              <a
                href="https://wa.me/962797071717"
                target="_blank"
                rel="noreferrer"
                className="card contact-card contact-card-link"
              >
                <div className="icon">
                  <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
                </div>
                <div className="info">
                  <h3>WhatsApp</h3>
                  <p>079 7071717</p>
                </div>
              </a>
              <div className="card contact-card">
                <div className="icon">
                  <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                </div>
                <div className="info">
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:tala.aloqaili@gmail.com">
                      tala.aloqaili@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <form
              className="contact-form"
              action="mailto:tala.aloqaili@gmail.com"
              method="post"
              encType="text/plain"
            >
              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project or just say hello..."
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn">
                Send Message{" "}
                <i className="fa-solid fa-paper-plane" aria-hidden="true"></i>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer-title">
          Copyright &copy; {new Date().getFullYear()}{" "}
          <span>Tala AL-Oqaili</span>
        </p>
        <SocialLinks footer />
      </footer>
    </>
  );
}

export default App;
