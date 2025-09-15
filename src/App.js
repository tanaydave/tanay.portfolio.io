import './App.css';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">Tanay Portfolio</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#publications">Research Papers</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <main className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Tanay</span>
            </h1>
            <p className="hero-subtitle">
              Computer Science Graduate Student at NYU
            </p>
            <p className="hero-description">
              Passionate about building end-to-end products across web and data systems. 
              Currently pursuing MS in Computer Science at New York University.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card">
              <div className="card-icon">💻</div>
              <span>Full Stack Developer</span>
            </div>
            <div className="floating-card">
              <div className="card-icon">🤖</div>
              <span>ML Engineer</span>
            </div>
            <div className="floating-card">
              <div className="card-icon">📊</div>
              <span>Data Analyst</span>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <h2 className="section-title">About Me</h2>
          <p className="section-description">
            I am a Computer Science graduate student at New York University (Courant Institute, Sep 2025 – May 2027)
            with a strong foundation from DJSCE (B.Tech Computer Engineering, CGPA 8.7/10). I enjoy building end-to-end
            products across web and data systems.
          </p>
          <div className="grid two-col">
            <div>
              <h3>Education</h3>
              <ul>
                <li>
                  New York University, Courant Institute of Mathematical Sciences — MS CS (Sep 2025 – May 2027), New York, USA. Courses: Fundamental Algorithms, Programming Languages, Predictive Analytics.
                </li>
                <li>
                  Dwarkadas J. Sanghvi College of Engineering — B.Tech Computer Engineering (Nov 2022 – Jun 2025), Mumbai, India. Courses: DSA, OS, OOP, DBMS, ML, CN, NLP, AI, Deep Learning.
                </li>
              </ul>
            </div>
            <div>
              <h3>Skills</h3>
              <ul className="skills">
                <li><strong>Languages:</strong> JavaScript, Python, Java, SQL, C/C++, TypeScript, HTML/CSS</li>
                <li><strong>Frameworks/Libraries:</strong> Node, React, Pandas, Express, Flutter, Numpy, Scikit-learn</li>
                <li><strong>Cloud/Databases:</strong> Firebase, MongoDB, MySQL, PostgreSQL, AWS</li>
                <li><strong>Tools:</strong> Microsoft Office, Figma, GitHub, VS Code, Postman, Canva, LaTeX</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <h2 className="section-title">Experience</h2>
          <div className="card">
            <h3>GadiGoda (RVKG Solutions Pvt Ltd) — Software Engineer Intern</h3>
            <p className="muted">June 2024 – Sep 2024</p>
            <ul>
              <li>Developed reusable React components in TypeScript, reducing code duplication by 15% and improving maintainability; adopted Agile with JIRA for better collaboration.</li>
              <li>Migrated backend from Firebase to MongoDB using Node.js scripts, reducing query latency by 30% and enabling 2× more concurrent users.</li>
              <li>Built analytics pipelines to automate reporting, cutting manual processing by 30% and uncovering station usage insights (peak vs off-peak hours).</li>
            </ul>
          </div>
          <div className="card">
            <h3>Orinova Innovation Technology Pvt Ltd — Full Stack Web Developer Intern</h3>
            <p className="muted">June 2023 – Sep 2023</p>
            <ul>
              <li>Designed and developed Orinova Foundation website using React, Node.js, and MongoDB, serving as a central hub with blogs, volunteer pages, and events.</li>
              <li>Integrated Stripe for secure donations, increasing online contributions by 50%.</li>
              <li>Deployed frontend on cPanel and backend on Render, ensuring 99.9% uptime.</li>
            </ul>
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-title">Projects</h2>
          <div className="card">
            <h3>BookMyGame</h3>
            <p className="muted">React, Node.js, Express, PostgreSQL, Sequelize, AWS S3, Google Auth, Nodemailer, Stripe</p>
            <ul>
              <li>Built a full-stack platform for tournament hosts and participants with backend APIs and frontend UI for event creation, profiles, and participation tracking.</li>
              <li>Implemented Google authentication, email notifications via Nodemailer, AWS S3 file storage, and Stripe payments.</li>
              <li>Used PostgreSQL with Sequelize, input validation, cron jobs, and Jest testing.</li>
            </ul>
          </div>
          <div className="card">
            <h3>Ettara Coffee House</h3>
            <p className="muted">Python, Flask, React, Selenium, Pandas, Scikit-Learn</p>
            <ul>
              <li>Dashboard to visualize sales trends and monitor competitor pricing; improved daily revenue tracking by 25%.</li>
              <li>Scraped and analyzed 1,000+ customer reviews to guide pricing, service, and product improvements.</li>
              <li>Applied ML and market basket analysis to design combos, increasing combo sales by 25%.</li>
            </ul>
          </div>
        </section>

        <section id="publications" className="section">
          <h2 className="section-title">Publications</h2>
          <ul className="pubs">
            <li>“Leveraging Transformer Models for Abstractive Summarization of Hindi Text” — Springer LNNS (Vol. 1296, SCIS 2024).</li>
            <li>“Getaway Guide ML Powered Travel Itinerary Curation” — Springer LNNS (Vol. 5589, AITA 2024).</li>
            <li>“Classification of Instagram Users and Prediction of Engagement Rates Using Machine Learning” — Springer LNNS (Vol. 1323, ICTCS 2024).</li>
          </ul>
        </section>

        <section id="contact" className="section">
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-description">
            I'm always interested in new opportunities and collaborations. 
            Feel free to reach out if you'd like to work together!
          </p>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>Email</h4>
                  <p>your.email@example.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>New York, USA</p>
                </div>
              </div>
            </div>
            <div className="contact-actions">
              <a className="btn btn-primary" href="mailto:your.email@example.com?subject=Hello%20Tanay&body=Hi%20Tanay,%20I%27d%20like%20to%20connect." rel="noopener noreferrer">
                Send Message
              </a>
              <a className="btn btn-secondary" href="https://github.com" target="_blank" rel="noopener noreferrer">
                View GitHub
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <p className="muted">© {new Date().getFullYear()} Tanay. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
