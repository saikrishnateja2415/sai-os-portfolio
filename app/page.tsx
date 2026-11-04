import Navbar from "./components/Navbar";
import PortfolioAnimations from "./components/PortfolioAnimations";

export default function Home() {
  return (
    <main>
      <Navbar />
      <PortfolioAnimations />

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-layout">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              Available for opportunities
            </div>

            <h1>
              Hi, I&apos;m Sai Krishna
              <br />
              Teja Nerusu
            </h1>

            <h2>Software Implementation | Technical Support | <br /> AI Engineering</h2>

            <p className="hero-description">
              I combine software implementation, technical support and AI engineering
              to deliver practical, user-focused technology solutions.
            </p>

            <div className="hero-buttons">
              <a className="primary-button" href="#projects">
                View My Projects →
              </a>

              <a
                className="secondary-button"
                href="/Sai-Krishna-CV.pdf"
                download
              >
                Download CV
              </a>
            </div>

            <div className="tech-stack" aria-label="Primary technologies">
              <span className="tech-badge">
                <span className="tech-icon react-icon">⚛</span>
                React
              </span>

              <span className="tech-badge">
                <span className="tech-icon node-icon">JS</span>
                Node.js
              </span>

              <span className="tech-badge">
                <span className="tech-icon python-icon">Py</span>
                Python
              </span>

              <span className="tech-badge">
                <span className="tech-icon kotlin-icon">K</span>
                Kotlin
              </span>
            </div>
          </div>

          <div className="portrait-area">
            <div className="portrait-glow" />

            <div className="orbit orbit-one" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="orbit orbit-two" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className="portrait-circle">
              <img
                src="/images/sai-portrait.png"
                alt="Sai Krishna Teja Nerusu"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-label">About me</span>
          <h2>I build useful systems, not just demos.</h2>

          <p>
            My work combines software engineering, artificial intelligence and
            user-focused problem-solving.
          </p>
        </div>

        <div className="about-layout">
          <div className="about-story">
            <p className="about-introduction">
              I&apos;m Sai Krishna Teja Nerusu, a technology professional based
              in Glasgow, United Kingdom, with an MSc in Advanced Computer
              Science with Artificial Intelligence from the University of Strathclyde.
            </p>

            <p>
              I combine hands-on software development with professional experience
              in technical support, data implementation, application troubleshooting
              and customer onboarding. At SchoolKnot, I supported platform
              implementation for more than 40 schools and helped users adopt
              new systems.
            </p>

            <p>
              During my MSc, I designed and developed Ultra Class, an AI-powered
              classroom engagement platform that combines real-time questions,
              interactive quizzes, engagement analytics and AI-driven insights.
            </p>

            <a className="about-link" href="#experience">
              Explore my experience
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="about-highlights">
            <article className="about-card">
              <span className="about-card-number">01</span>
              <div>
                <h3>AI Engineering</h3>
                <p>
                  Building practical AI features such as clustering, summarisation,
                  analytics and intelligent recommendations.
                </p>
              </div>
            </article>

            <article className="about-card">
              <span className="about-card-number">02</span>
              <div>
                <h3>Software Implementation</h3>
                <p>
                  Supporting software deployment, data implementation,
                  platform configuration and customer onboarding,
                  with hands-on experience supporting over 40 schools.
                </p>
              </div>
            </article>

            <article className="about-card">
              <span className="about-card-number">03</span>
              <div>
                <h3>Technical Support</h3>
                <p>
                  Providing technical troubleshooting, application support,
                  user training and customer onboarding, with experience resolving
                  issues and supporting software adoption.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="about-details">
          <div>
            <span>Location</span>
            <strong>Glasgow, United Kingdom</strong>
          </div>

          <div>
            <span>Education</span>
            <strong>MSc Advanced Computer Science with AI</strong>
          </div>

          <div>
            <span>Current focus</span>
            <strong>Software Implementation | Technical Support | AI Engineering</strong>
          </div>
        </div>
      </section>

      <section className="featured-section" id="projects">
        <div className="section-heading">
          <span className="section-label">Selected work</span>
          <h2>Featured Project</h2>

          <p>
            A practical example of how I combine AI, full-stack development and
            user-focused design.
          </p>
        </div>

        <article className="featured-project">
          <div className="project-information">
            <div className="project-number">01</div>

            <span className="project-label">Flagship project</span>

            <h3>Ultra Class</h3>

            <p className="project-subtitle">
              AI-powered classroom engagement platform
            </p>

            <p className="project-description">
              Ultra Class is a mobile-responsive classroom platform designed to
              improve communication between students and lecturers. It combines
              live questions, session management, quizzes and AI-powered
              insights in one application.
            </p>

            <div className="project-features">
              <span>AI question clustering</span>
              <span>Session summaries</span>
              <span>Engagement analytics</span>
              <span>Teaching recommendations</span>
            </div>

            <div className="project-technologies">
              <span>React</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
              <span>Generative AI</span>
            </div>

            <div className="project-actions">
              <a
                className="project-primary-link"
                href="/projects/ultra-class"
              >
                Explore Case Study
                <span aria-hidden="true">→</span>
              </a>

              <a
                className="project-secondary-link"
                href="https://github.com/saikrishnateja2415/ultra-class.git"
                target="_blank"
                rel="noreferrer"
              >
                View GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="project-visual">
            <div className="project-browser">
              <div className="browser-toolbar">
                <div className="browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="browser-address">Ultra Class Dashboard</div>
              </div>

              <div className="project-image-wrapper">
                <img
                  src="/images/projects/ultra-class-dashboard.png"
                  alt="Ultra Class application dashboard"
                />
              </div>
            </div>

            <div className="project-glow" />
          </div>
        </article>
      </section>
      {/* EXPERIENCE SECTION */}

      <section className="experience-section" id="experience">
        <div className="section-heading">
          <span className="section-label">Professional journey</span>
          <h2>Experience</h2>

          <p>
            Experience across technical support, software implementation and
            application development.
          </p>
        </div>

        <div className="experience-timeline">
          <article className="experience-item">
            <div className="timeline-marker">
              <span />
            </div>

            <div className="experience-date">
              <span>August 2024</span>
              <span>August 2025</span>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <div>
                  <span className="experience-type">
                    Full-time experience
                  </span>

                  <h3>Technical Support Engineer</h3>
                  <h4>SchoolKnot</h4>
                  <p>Promoted from Data Implementation Engineer</p>
                </div>

                <span className="experience-location">India</span>
              </div>

              <p>
                Supported the implementation and adoption of a school-management
                platform while helping customers resolve technical and operational
                issues.
              </p>

              <ul className="experience-achievements">
                <li>
                  Supported data implementation and platform configuration for more
                  than 40 schools.
                </li>

                <li>
                  Delivered product training and onboarding support to school
                  administrators and staff.
                </li>

                <li>
                  Investigated user-reported issues and coordinated solutions with
                  technical teams.
                </li>

                <li>
                  Translated customer requirements into clear implementation and
                  support actions.
                </li>
              </ul>

              <div className="experience-skills">
                <span>Technical Support</span>
                <span>Data Implementation</span>
                <span>Customer Onboarding</span>
                <span>Troubleshooting</span>
              </div>
            </div>
          </article>

          <article className="experience-item">
            <div className="timeline-marker">
              <span />
            </div>

            <div className="experience-date">
              <span>June 2023</span>
              <span>October 2023</span>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <div>
                  <span className="experience-type">
                    Graduate experience
                  </span>

                  <h3>Programmer Analyst Trainee</h3>
                  <h4>Astragen India Pvt. Ltd.</h4>
                </div>

                <span className="experience-location">India</span>
              </div>

              <p>
                Contributed to the development of AstraOne TV, a Flutter-based
                application, as part of an Agile software-development team.
              </p>

              <ul className="experience-achievements">
                <li>
                  Developed responsive user-interface components using Flutter and
                  Dart.
                </li>

                <li>
                  Integrated application screens with APIs and handled dynamic
                  content.
                </li>

                <li>
                  Tested interface behaviour across different screen sizes and
                  devices.
                </li>

                <li>
                  Participated in Agile sprint activities, reviews and technical
                  discussions.
                </li>
              </ul>

              <div className="experience-skills">
                <span>Flutter</span>
                <span>Dart</span>
                <span>API Integration</span>
                <span>Agile</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SKILLS SECTION */}

      <section className="skills-section" id="skills">
        <div className="section-heading">
          <span className="section-label">Technical toolkit</span>
          <h2>Skills &amp; Technologies</h2>

          <p>
            The technologies and capabilities I use to design, develop and support
            practical software products.
          </p>
        </div>

        <div className="skills-grid">
          <article className="skill-category">
            <div className="skill-category-header">
              <span className="skill-category-number">01</span>

              <div>
                <h3>Frontend Development</h3>
                <p>Responsive and accessible user interfaces.</p>
              </div>
            </div>

            <div className="skill-list">
              <span>React</span>
              <span>Next.js</span>
              <span>TypeScript</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Responsive Design</span>
            </div>
          </article>

          <article className="skill-category">
            <div className="skill-category-header">
              <span className="skill-category-number">02</span>

              <div>
                <h3>Backend &amp; Databases</h3>
                <p>Secure APIs and data-driven applications.</p>
              </div>
            </div>

            <div className="skill-list">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST APIs</span>
              <span>MongoDB</span>
              <span>SQL</span>
              <span>Authentication</span>
              <span>Role-Based Access</span>
            </div>
          </article>

          <article className="skill-category">
            <div className="skill-category-header">
              <span className="skill-category-number">03</span>

              <div>
                <h3>AI &amp; Data</h3>
                <p>Intelligent features designed around user needs.</p>
              </div>
            </div>

            <div className="skill-list">
              <span>Python</span>
              <span>Generative AI</span>
              <span>Prompt Engineering</span>
              <span>AI Integration</span>
              <span>Data Analysis</span>
              <span>Microsoft Excel</span>
              <span>Evaluation Logging</span>
            </div>
          </article>

          <article className="skill-category">
            <div className="skill-category-header">
              <span className="skill-category-number">04</span>

              <div>
                <h3>Mobile Development</h3>
                <p>Cross-platform and native mobile experiences.</p>
              </div>
            </div>

            <div className="skill-list">
              <span>Flutter</span>
              <span>Dart</span>
              <span>Kotlin</span>
              <span>Jetpack Compose</span>
              <span>Mobile UI</span>
              <span>API Integration</span>
            </div>
          </article>

          <article className="skill-category">
            <div className="skill-category-header">
              <span className="skill-category-number">05</span>

              <div>
                <h3>Tools &amp; Workflow</h3>
                <p>Development, collaboration and delivery tools.</p>
              </div>
            </div>

            <div className="skill-list">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
              <span>Agile</span>
              <span>Debugging</span>
            </div>
          </article>

          <article className="skill-category">
            <div className="skill-category-header">
              <span className="skill-category-number">06</span>

              <div>
                <h3>Technical Support</h3>
                <p>Clear, user-focused technical problem solving.</p>
              </div>
            </div>

            <div className="skill-list">
              <span>Troubleshooting</span>
              <span>Customer Support</span>
              <span>Data Implementation</span>
              <span>User Training</span>
              <span>Documentation</span>
              <span>Incident Resolution</span>
              <span>Software Implementation</span>
              <span>SaaS Support</span>
              <span>Customer Onboarding</span>
            </div>
          </article>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section" id="contact">
        <div className="contact-glow contact-glow-one" />
        <div className="contact-glow contact-glow-two" />

        <div className="contact-layout">
          <div className="contact-content">
            <span className="section-label">Get in touch</span>

            <h2>
              Let&apos;s build something
              <span> useful.</span>
            </h2>

            <p>
              I&apos;m currently seeking opportunities across the UK in Software
              Implementation, Technical Support, Data Analytics and AI Engineering.
              With hands-on experience in software deployment, customer onboarding
              and application support, I&apos;m eager to contribute to a team where
              I can solve real-world technical challenges.
            </p>

            <a
              className="contact-email-button"
              href="mailto:nerususaikrishnateja1@gmail.com"
            >
              <span className="contact-button-icon">@</span>

              <span>
                <small>Send me an email</small>
                nerususaikrishnateja1@gmail.com
              </span>

              <span className="contact-button-arrow" aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-status">
              <span className="contact-status-dot" />

              <div>
                <small>Current status</small>
                <strong>Available for opportunities</strong>
              </div>
            </div>

            <a
              className="contact-card"
              href="https://www.linkedin.com/in/sai-krishna-teja-nerusu-38a1131b8/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card-icon">in</span>

              <span>
                <small>Professional network</small>
                <strong>LinkedIn</strong>
              </span>

              <span className="contact-card-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              className="contact-card"
              href="https://github.com/saikrishnateja2415"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card-icon github-icon">GH</span>

              <span>
                <small>Explore my code</small>
                <strong>GitHub</strong>
              </span>

              <span className="contact-card-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <a className="contact-card" href="tel:+447352688319">
              <span className="contact-card-icon phone-icon">☎</span>

              <span>
                <small>Call me</small>
                <strong>+44 7352 688319</strong>
              </span>

              <span className="contact-card-arrow" aria-hidden="true">
                →
              </span>
            </a>

            <div className="contact-location">
              <span className="location-pin" aria-hidden="true">
                ●
              </span>

              <span>
                <small>Based in</small>
                <strong>Glasgow, United Kingdom</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="site-footer">
        <a className="footer-logo" href="#">
          <span className="logo-mark">S</span>

          <span>
            <strong>SAI.OS</strong>
            <small>Software Implementation | Technical Support | AI Engineering</small>
          </span>
        </a>

        <p>
          Designed and developed by Sai Krishna Teja Nerusu.
        </p>

        <div className="footer-actions">
          <a
            href="mailto:nerususaikrishnateja1@gmail.com"
            aria-label="Send Sai an email"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/sai-krishna-teja-nerusu-38a1131b8/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/saikrishnateja2415"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a className="back-to-top" href="#" aria-label="Return to top">
            ↑
          </a>
        </div>
      </footer>

    </main>
  );
}