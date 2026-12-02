import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'HireMate AI - Agentic Recruitment Assistant',
      label: 'Agentic AI',
      description: 'A stateful multi-agent workflow built with LangGraph: a supervisor agent routes work to resume-screening, job-matching, and outreach-drafting agents. Human-in-the-loop approvals pause the graph so a recruiter can approve, edit, or reject steps from a React dashboard. Includes a LangChain RAG pipeline with pgvector, PostgreSQL checkpointing, LangSmith tracing and evaluation, and live streaming over Server-Sent Events.',
      technologies: ['LangGraph', 'LangChain', 'LangSmith', 'RAG', 'pgvector', 'FastAPI', 'React', 'Docker'],
      githubLink: 'https://github.com/csonal0947/HireMate-AI'
    },
    {
      title: 'Resume AI - GenAI Resume Optimization SaaS',
      label: 'Generative AI SaaS',
      description: 'Upload a resume and job description to get an ATS match score, missing keyword and skill breakdown, an AI-rewritten resume, and a tailored cover letter, exportable as PDF / DOCX. Supports Claude, OpenAI, and Gemini behind one provider-agnostic interface, with a hallucination guardrail so the AI cannot invent skills.',
      technologies: ['FastAPI', 'SQLAlchemy 2.0', 'PostgreSQL', 'Celery', 'Redis', 'Claude', 'OpenAI', 'Gemini', 'Stripe', 'React'],
      githubLink: 'https://github.com/csonal0947/Resume-AI'
    },
    {
      title: 'Pet Name Generator',
      label: 'LLM App',
      description: 'A React + FastAPI app that generates context-aware suggestions with LangChain and the Groq LLM API, using prompt-engineered templates exposed through REST endpoints.',
      technologies: ['LangChain', 'Groq', 'Prompt Engineering', 'FastAPI', 'React'],
      githubLink: 'https://github.com/csonal0947/Pet_name_generator'
    },
    {
      title: 'StockLens - Stock Analysis Platform',
      description: 'A full stack stock analysis platform with React.js and Django REST Framework, JWT authentication, and PostgreSQL persistence. Backend proxy APIs aggregate data from multiple financial data sources, with pagination and query optimization.',
      technologies: ['React', 'Django REST Framework', 'JWT', 'PostgreSQL', 'Python'],
      image: '/StockLens_img.png',
      liveLink: 'https://stock-lens-six.vercel.app/',
      githubLink: 'https://github.com/csonal0947/StockLens'
    },
    {
      title: 'Student Attendance Tracker',
      label: 'Mobile App',
      description: 'A cross-platform React Native + Expo app for teachers to record attendance and fees, with parent-facing visibility, Firebase / Firestore real-time sync, and security rules controlling teacher and parent access.',
      technologies: ['React Native', 'Expo', 'Firebase', 'Firestore'],
      githubLink: 'https://github.com/csonal0947/Student_attendance_app'
    }
  ];

  return (
    <div className="projects">
      <div className="projects-bg">
        <div className="projects-orb projects-orb-1"></div>
        <div className="projects-orb projects-orb-2"></div>
      </div>

      <div className="projects-header">
        <span className="section-tag">Portfolio</span>
        <h1 className="gradient-text">Featured Projects</h1>
        <p>AI and full stack projects I've built end to end</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="project-card glass-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="project-image-wrapper">
              <div className="project-image">
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="project-placeholder">
                    <span className="placeholder-label">{project.label}</span>
                    <span className="placeholder-title gradient-text">{project.title.split(' - ')[0]}</span>
                  </div>
                )}
              </div>
              <div className="project-overlay">
                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="overlay-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    <span>Live Demo</span>
                  </a>
                )}
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="overlay-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                    </svg>
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
