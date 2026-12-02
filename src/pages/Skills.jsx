import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Agentic AI & LLM Frameworks',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2"></rect>
          <rect x="9" y="9" width="6" height="6"></rect>
          <line x1="9" y1="1" x2="9" y2="4"></line>
          <line x1="15" y1="1" x2="15" y2="4"></line>
          <line x1="9" y1="20" x2="9" y2="23"></line>
          <line x1="15" y1="20" x2="15" y2="23"></line>
          <line x1="20" y1="9" x2="23" y2="9"></line>
          <line x1="20" y1="14" x2="23" y2="14"></line>
          <line x1="1" y1="9" x2="4" y2="9"></line>
          <line x1="1" y1="14" x2="4" y2="14"></line>
        </svg>
      ),
      skills: ['LangChain', 'LangGraph', 'Multi-Agent Systems', 'Human-in-the-Loop (HITL)', 'LangSmith', 'Tool / Function Calling', 'Structured Outputs (Pydantic)', 'State Management & Checkpointing']
    },
    {
      title: 'Applied Generative AI',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"></path>
        </svg>
      ),
      skills: ['LLM API Integration', 'Prompt Engineering', 'RAG', 'Embeddings', 'Vector Search (pgvector)', 'Provider-Agnostic LLM Abstraction', 'Hallucination Guardrails', 'AI Document Processing']
    },
    {
      title: 'LLM Providers',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      ),
      skills: ['Anthropic Claude', 'OpenAI', 'Google Gemini', 'Groq']
    },
    {
      title: 'Languages & Backend',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
          <line x1="6" y1="6" x2="6.01" y2="6"></line>
          <line x1="6" y1="18" x2="6.01" y2="18"></line>
        </svg>
      ),
      skills: ['Python', 'FastAPI', 'Django', 'Django REST Framework', 'Flask', 'SQLAlchemy 2.0 (async)', 'JavaScript (ES6+)', 'TypeScript', 'RESTful APIs', 'Server-Sent Events (SSE)', 'JWT Authentication', 'Celery', 'Redis', 'Clean Architecture']
    },
    {
      title: 'Frontend & Mobile',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
      skills: ['React.js', 'React 19', 'Vite', 'Tailwind CSS', 'Chart.js', 'React Native', 'Expo', 'HTML5', 'CSS3']
    },
    {
      title: 'Data',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
        </svg>
      ),
      skills: ['PostgreSQL', 'pgvector', 'MySQL', 'SQLite', 'Firebase / Firestore']
    },
    {
      title: 'Tools & Deployment',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      ),
      skills: ['Git / GitHub', 'Docker', 'Render', 'Vercel', 'Netlify', 'Stripe', 'EAS Build', 'Figma', 'VS Code', 'PyCharm']
    }
  ];

  return (
    <div className="skills">
      <div className="skills-bg">
        <div className="skills-orb skills-orb-1"></div>
        <div className="skills-orb skills-orb-2"></div>
      </div>

      <div className="skills-header">
        <span className="section-tag">What I Work With</span>
        <h1 className="gradient-text">Skills & Technologies</h1>
        <p>The tools and technologies I use to build AI-powered applications</p>
      </div>

      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div 
            key={index} 
            className="skill-category glass-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="category-header">
              <span className="category-icon">{category.icon}</span>
              <h2>{category.title}</h2>
            </div>
            <div className="skills-tags">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex} className="skill-chip">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
