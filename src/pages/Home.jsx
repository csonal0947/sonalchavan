import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const roles = ['AI Engineer', 'Generative AI Developer', 'LangChain & LangGraph Builder', 'Python Full Stack Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(() => {
        setText(currentRole.substring(0, isDeleting ? text.length - 1 : text.length + 1));
      }, isDeleting ? 40 : 80);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <div className="home">
      {/* Animated background elements */}
      <div className="bg-decoration">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
        <div className="bg-grid"></div>
      </div>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span>Open to AI Engineer / GenAI roles</span>
          </div>
          <h1 className="hero-greeting">Hi, I'm</h1>
          <h2 className="hero-name gradient-text">Sonal Chavan</h2>
          <div className="hero-role">
            <span className="role-text">{text}</span>
            <span className="cursor">|</span>
          </div>
          <p className="hero-description">
            I build AI-powered applications end to end: agentic workflows with LangGraph,
            RAG pipelines with LangChain, and fast Python backends with FastAPI and Django,
            all the way to a React frontend and production deployment.
          </p>
          <div className="hero-cta">
            <Link to="/projects" className="cta-primary">
              <span>View My Work</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </Link>
            <Link to="/contact" className="cta-secondary">Get in Touch</Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">5</span>
              <span className="stat-label">AI & Full Stack Projects</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">4</span>
              <span className="stat-label">LLM Providers</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">6 mo</span>
              <span className="stat-label">Full Stack Internship</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="avatar-ring">
            <div className="avatar-glow"></div>
            <div className="avatar-container">
              <img src="/my_photo.png" alt="Sonal Chavan" />
            </div>
          </div>
          <div className="floating-tags">
            <span className="float-tag tag-1"> LangGraph</span>
            <span className="float-tag tag-2"> LangChain</span>
            <span className="float-tag tag-3"> FastAPI</span>
            <span className="float-tag tag-4"> Python</span>
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-header">
          <span className="section-tag">Experience</span>
          <h2 className="gradient-text">Where I've Worked</h2>
        </div>
        <div className="experience-card glass-card">
          <div className="experience-top">
            <div>
              <h3>Python Full Stack Developer Intern</h3>
              <span className="experience-company">ENVISION</span>
            </div>
            <span className="experience-date">Dec 2025 - Jun 2026</span>
          </div>
          <ul className="experience-points">
            <li>Built and deployed multiple full stack CRUD applications with Python (Django, Django REST Framework, FastAPI, Flask) and React.js, focusing on REST API design, JWT authentication, and relational data modeling (MySQL, PostgreSQL).</li>
            <li>Applied OOP principles and responsive UI design, shipped through production deployment workflows (Render, Netlify, Vercel).</li>
            <li>Collaborated through Git / GitHub-based workflows, including branching, pull requests, and code reviews.</li>
          </ul>
        </div>
      </section>


    </div>
  );
};

export default Home;
