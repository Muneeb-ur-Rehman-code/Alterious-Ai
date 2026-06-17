// src/App.jsx
import { useState } from 'react';
import {
  FileText,
  Play,
  ArrowRight,
  Check,
  Award,
  Briefcase,
  Code,
  Sparkles,
  RefreshCw,
  Eye,
  X,
  Menu,
  ChevronRight,
  Mail,
  Zap,
  Globe,
  Star
} from 'lucide-react';
import './App.css';

const Github = ({ size = 20, color = "currentColor", className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20, color = "currentColor", fill = "none", className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill === "none" ? "none" : color}
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" fill={fill === "none" ? "none" : color} />
  </svg>
);

const Instagram = ({ size = 20, color = "currentColor", className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
  </svg>
);

function App() {
  const [activeProject, setActiveProject] = useState('nexacare');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const projectsData = {
    nexacare: {
      title: "NexaCare Health Platform",
      role: "Lead Full Stack Developer",
      desc: "Built a fully-featured telemedicine system connecting patients with doctors in real-time. Features include integrated WebRTC video consultations, automated prescription generation, and an interactive health tracking dashboard. Used React, Node.js, and WebSockets to scale up to 10k daily active users.",
      tags: ["React", "Node.js", "WebRTC", "Socket.io"],
      gradient: "linear-gradient(45deg, #0F6D68, #24B8A6)",
      stats: { projects: 15, certs: 4, skills: 8, internships: 2 }
    },
    flowdash: {
      title: "FlowDash Analytics",
      role: "Frontend Engineer Partner",
      desc: "Developed a real-time user session tracker and data analytics interface. Engineered a high-performance custom graphing system that renders 50k+ data points at 60fps without lag. Implemented server-sent events (SSE) for zero-latency metric streaming.",
      tags: ["Vue.js", "D3.js", "TypeScript", "SSE"],
      gradient: "linear-gradient(45deg, #6B5DFF, #63D7C9)",
      stats: { projects: 12, certs: 6, skills: 9, internships: 3 }
    },
    taskly: {
      title: "Taskly Productivity",
      role: "Core UI Architect",
      desc: "Created a collaborative, drag-and-drop workspace layout with offline support and optimistic updates. Features a robust client-side synchronization system resolving cross-device merge conflicts seamlessly. Achieved 98% user satisfaction rate in open-beta.",
      tags: ["React", "Redux", "PWA", "IndexedDB"],
      gradient: "linear-gradient(45deg, #F6C453, #1BAA9C)",
      stats: { projects: 18, certs: 3, skills: 10, internships: 1 }
    },
    devconnect: {
      title: "DevConnect Platform",
      role: "Backend Specialist",
      desc: "Constructed a secure social networking framework for developers featuring live markdown collaborative writing spaces. Created advanced recommendation algorithms suggesting coding partners based on tech stack synergy and GitHub repository activity.",
      tags: ["Next.js", "GraphQL", "Python", "Neo4j"],
      gradient: "linear-gradient(45deg, #0F6D68, #6B5DFF)",
      stats: { projects: 20, certs: 5, skills: 12, internships: 4 }
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (emailInput.trim() !== '') {
      setEmailSubmitted(true);
      setEmailInput('');
      setTimeout(() => setEmailSubmitted(false), 5000);
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav className={`navbar ${menuOpen ? 'navbar-menu-open' : ''}`}>
        <div className="logo-container">
          <div className="logo-placeholder">A</div>
          <span className="logo-text">alterious.ai</span>
        </div>
        <ul className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <li className="nav-menu-cta-item">
            <a href="#generate" className="nav-cta btn-text" onClick={() => setMenuOpen(false)}>
              Get started <ArrowRight size={18} />
            </a>
          </li>
          <li><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a></li>
          <li><a href="#examples" onClick={() => setMenuOpen(false)}>Examples</a></li>
          <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
          <li><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        </ul>
        <div className="navbar-actions">
          <button
            type="button"
            className="nav-menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <a href="#generate" className="nav-cta btn-text nav-cta-header">
            Get started <ArrowRight size={18} />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section" id="hero">
        <div className="hero-bg-placeholder"></div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="hero-alert-text">No internships? No good offers? No interview call?</p>
              <h1 className="hero-heading-new">
                Maybe you don't need more skills<br />
                — but a <span className="elevated">better portfolio.</span>
              </h1>
              <p className="body-large hero-description">
                Alterious.ai turns your GitHub, LinkedIn and CV into a stunning portfolio that gets you noticed.
              </p>
              <div className="hero-actions">
                <a href="#generate" className="btn-hero-build">
                  Build my portfolio <Sparkles size={18} />
                </a>
                <a href="#how-it-works" className="btn-secondary">
                  <div className="play-icon-container">
                    <Play size={16} fill="var(--color-text-heading)" />
                  </div>
                  See live example
                </a>
              </div>
            </div>

            {/* AI Core Circle Visual Area */}
            <div className="hero-visual">
              {/* Outer connections lines (SVG) */}
              <svg width="400" height="400" style={{ position: 'absolute', zIndex: 1, pointerEvents: 'none' }}>
                <path d="M 60,110 Q 200,200 200,200" stroke="rgba(99, 215, 201, 0.4)" strokeWidth="2" fill="none" strokeDasharray="5 5" />
                <path d="M 340,110 Q 200,200 200,200" stroke="rgba(99, 215, 201, 0.4)" strokeWidth="2" fill="none" strokeDasharray="5 5" />
                <path d="M 80,310 Q 200,200 200,200" stroke="rgba(99, 215, 201, 0.4)" strokeWidth="2" fill="none" strokeDasharray="5 5" />
              </svg>

              {/* The AI Core Circle */}
              <div className="ai-core-circle">
                <div className="ai-core-logo">
                  <svg className="ai-core-logo-svg" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="30" />
                    <circle cx="50" cy="50" r="20" strokeDasharray="4 4" />
                    <path d="M 30,50 L 70,50 M 50,30 L 50,70" />
                  </svg>
                  <span style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '1px', marginTop: '10px' }}>AI CORE</span>
                </div>
              </div>

              {/* Nodes orbiting the core */}
              <div className="hero-node node-linkedin">
                <Linkedin size={18} color="#0077B5" fill="#0077B5" />
                <span>LinkedIn</span>
              </div>

              <div className="hero-node node-github">
                <Github size={18} color="#181717" />
                <span>GitHub</span>
              </div>

              <div className="hero-node node-cv">
                <FileText size={18} color="#6B5DFF" />
                <span>Upload CV</span>
              </div>

              {/* Portfolio Mockup Preview Card */}
              <div className="hero-mockup-card">
                <div className="mockup-header">
                  <div className="mockup-dot"></div>
                  <div className="mockup-dot"></div>
                  <div className="mockup-dot"></div>
                  <div className="mockup-url">alterious.ai/alexmorgan</div>
                </div>
                <div className="mockup-body">
                  <div className="mockup-profile">
                    <div className="mockup-avatar"></div>
                    <div className="mockup-profile-info">
                      <div className="mockup-title">Alex Morgan</div>
                      <div className="mockup-subtitle">Full Stack Developer</div>
                    </div>
                  </div>
                  <div className="mockup-tags">
                    <span className="mockup-tag">React</span>
                    <span className="mockup-tag">Node.js</span>
                    <span className="mockup-tag">AI Powered</span>
                  </div>
                  <div className="mockup-item">
                    <div className="mockup-item-left">
                      <Code size={14} className="mockup-item-icon" />
                      <div>
                        <div className="mockup-item-title">NexaCare Platform</div>
                        <div className="mockup-item-desc">Telehealth SaaS</div>
                      </div>
                    </div>
                    <ChevronRight size={14} color="#888" />
                  </div>
                  <div className="mockup-item">
                    <div className="mockup-item-left">
                      <Code size={14} className="mockup-item-icon" />
                      <div>
                        <div className="mockup-item-title">FlowDash Board</div>
                        <div className="mockup-item-desc">Analytics Tool</div>
                      </div>
                    </div>
                    <ChevronRight size={14} color="#888" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section problem-section" id="problem">
        <div className="container">
          <div className="problem-layout">
            {/* Left: header + 3 cards */}
            <div className="problem-left">
              <div className="problem-header">
                <span className="small-label" style={{ color: '#1BAA9C' }}>The Problem</span>
                <h2 className="section-title" style={{ textAlign: 'left', fontSize: '38px', marginBottom: '40px' }}>Students have achievements everywhere.<br />But their story is scattered.</h2>
              </div>
              <div className="problem-cards-row">
                {/* Problem Card 1 */}
                <div className="problem-card-sm">
                  <div className="problem-card-icon-wrap" style={{ background: '#F1F5F9' }}>
                    <Github size={22} color="#182124" />
                  </div>
                  <h3 className="problem-card-title">GitHub</h3>
                  <p className="problem-card-desc">Projects hidden in repositories that recruiters never see.</p>
                </div>

                {/* Problem Card 2 */}
                <div className="problem-card-sm">
                  <div className="problem-card-icon-wrap" style={{ background: '#E0F2FE' }}>
                    <Linkedin size={22} color="#0284C7" fill="#0284C7" />
                  </div>
                  <h3 className="problem-card-title">LinkedIn</h3>
                  <p className="problem-card-desc">Professional experience separated from technical work.</p>
                </div>

                {/* Problem Card 3 */}
                <div className="problem-card-sm">
                  <div className="problem-card-icon-wrap" style={{ background: '#FAF5FF' }}>
                    <FileText size={22} color="#7C3AED" />
                  </div>
                  <h3 className="problem-card-title">CV / Resume</h3>
                  <p className="problem-card-desc">Static resumes become outdated the moment you submit them.</p>
                </div>
              </div>
            </div>

            {/* Right: Animation Diagram */}
            <div className="problem-right">
              <div className="problem-visual-container">
                <div className="problem-triangle">
                  <svg width="300" height="260" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <line x1="150" y1="30" x2="30" y2="230" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
                    <line x1="150" y1="30" x2="270" y2="230" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
                    <line x1="30" y1="230" x2="270" y2="230" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" strokeDasharray="6 6" />
                    <circle cx="150" cy="145" r="6" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                    <circle cx="95" cy="195" r="6" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" />
                  </svg>
                  <div className="problem-node node-top"><Github size={26} color="#181717" /></div>
                  <div className="problem-node node-right"><Linkedin size={26} color="#0077B5" fill="#0077B5" /></div>
                  <div className="problem-node node-left"><FileText size={26} color="#6B5DFF" /></div>
                  <div className="problem-node-center"><X size={20} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution Section (Dark Bg) */}
      <section className="section solution-section" id="features">
        <div className="container">
          <div className="section-header">
            <span className="small-label">Our Solution</span>
            <h2 className="section-title">One AI. One Portfolio.<br />One Professional Identity.</h2>
          </div>

          <div className="solution-layout">
            {/* Left Column - 5 Input Cards */}
            <div className="solution-left-cards">
              <div className="solution-input-card">
                <div className="solution-input-card-icon" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <Github size={20} color="white" />
                </div>
                <span className="solution-input-card-text">GitHub</span>
              </div>
              <div className="solution-input-card">
                <div className="solution-input-card-icon" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <Linkedin size={20} color="#0077B5" fill="#0077B5" />
                </div>
                <span className="solution-input-card-text">LinkedIn</span>
              </div>
              <div className="solution-input-card">
                <div className="solution-input-card-icon" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <FileText size={20} color="#6B5DFF" />
                </div>
                <span className="solution-input-card-text">CV / Resume</span>
              </div>
              <div className="solution-input-card">
                <div className="solution-input-card-icon" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <Award size={20} color="#63D7C9" />
                </div>
                <span className="solution-input-card-text">Certificates</span>
              </div>
              <div className="solution-input-card">
                <div className="solution-input-card-icon" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <Briefcase size={20} color="#63D7C9" />
                </div>
                <span className="solution-input-card-text">Projects</span>
              </div>
            </div>

            {/* Center - Brain + connecting lines + placeholder image */}
            <div className="solution-center">
              <svg width="100%" height="300" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 0 }}>
                {/* Lines from left cards to brain */}
                <line x1="0" y1="60" x2="45%" y2="150" stroke="#3A737F" strokeWidth="1.5" opacity="0.5" />
                <line x1="0" y1="100" x2="45%" y2="150" stroke="#3A737F" strokeWidth="1.5" opacity="0.5" />
                <line x1="0" y1="150" x2="45%" y2="150" stroke="#3A737F" strokeWidth="1.5" opacity="0.5" />
                <line x1="0" y1="200" x2="45%" y2="150" stroke="#3A737F" strokeWidth="1.5" opacity="0.5" />
                <line x1="0" y1="240" x2="45%" y2="150" stroke="#3A737F" strokeWidth="1.5" opacity="0.5" />
                {/* Line from brain to right */}
                <line x1="55%" y1="150" x2="100%" y2="150" stroke="#3A737F" strokeWidth="1.5" opacity="0.5" />
              </svg>
              <div className="solution-brain-circle">🧠</div>
              <div className="solution-placeholder-img">[ Image Placeholder ]</div>
            </div>

            {/* Right Column - Portfolio URL + Checklist */}
            <div className="solution-right-panel">
              <div>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '12px', fontWeight: 500 }}>Your Portfolio Website</p>
                <div className="solution-url-box">
                  <span className="solution-url-text">alterius.ai/username</span>
                  <div className="solution-url-check">
                    <Check size={14} />
                  </div>
                </div>
              </div>
              <div className="solution-checklist">
                <div className="solution-check-item">
                  <div className="solution-check-bullet"><Check size={12} /></div>
                  <span>Auto-generated portfolio</span>
                </div>
                <div className="solution-check-item">
                  <div className="solution-check-bullet"><Check size={12} /></div>
                  <span>AI-written project descriptions</span>
                </div>
                <div className="solution-check-item">
                  <div className="solution-check-bullet"><Check size={12} /></div>
                  <span>Live GitHub syncing</span>
                </div>
                <div className="solution-check-item">
                  <div className="solution-check-bullet"><Check size={12} /></div>
                  <span>Always up to date</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section how-it-works-section" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <span className="small-label">How It Works</span>
            <h2 className="section-title">Create your portfolio<br />in minutes</h2>
          </div>

          <div className="how-it-works-grid">
            {/* Steps list */}
            <div className="steps-list">
              <div className="steps-line"></div>

              <div className="step-item">
                <div className="step-icon-wrapper">01</div>
                <div className="step-content">
                  <h4 className="step-title">Connect</h4>
                  <p className="step-desc">Connect your LinkedIn and GitHub profiles.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-icon-wrapper">02</div>
                <div className="step-content">
                  <h4 className="step-title">Upload</h4>
                  <p className="step-desc">Upload your CV / Resume.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-icon-wrapper">03</div>
                <div className="step-content">
                  <h4 className="step-title">Generate</h4>
                  <p className="step-desc">Our AI analyzes and builds your portfolio.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-icon-wrapper">04</div>
                <div className="step-content">
                  <h4 className="step-title">Share</h4>
                  <p className="step-desc">Share a single link everywhere.</p>
                </div>
              </div>
            </div>

            {/* Video Player Placeholder */}
            <div className="video-player-mockup">
              <div className="video-placeholder-bg"></div>
              <div className="video-glow-effect"></div>

              <div className="video-center-graphic">
                <div className="video-center-elements">
                  <div className="video-source-badge">
                    <Linkedin size={14} color="#0077B5" fill="#0077B5" />
                    <span>LinkedIn Profile</span>
                  </div>

                  <div className="video-play-btn">
                    <Play size={24} fill="white" />
                  </div>

                  <div className="video-source-badge badge-right" style={{ animationDelay: '1s' }}>
                    <Github size={14} color="#181717" />
                    <span>GitHub Repos</span>
                  </div>

                  <div className="video-mockup-screen">
                    <div className="video-screen-header"></div>
                    <div className="video-screen-body">
                      <div className="video-screen-bar bar-accent"></div>
                      <div className="video-screen-bar bar-half"></div>
                      <div className="video-screen-bar"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Player Timeline Bar */}
              <div className="video-controls-bar">
                <div className="video-time">0:00</div>
                <div className="video-timeline">
                  <div className="video-progress"></div>
                </div>
                <div className="video-time">1:25</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Students Love alterious.ai Section */}
      <section className="section benefits-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Students Love alterious.ai</h2>
          </div>

          <div className="benefits-grid">
            {/* Card 1 */}
            <div className="card-standard">
              <Zap className="benefit-card-icon" size={32} />
              <h3 className="benefit-card-title">Save Hours</h3>
              <p className="benefit-card-desc">No coding or design required.</p>
            </div>

            {/* Card 2 */}
            <div className="card-standard">
              <Star className="benefit-card-icon" size={32} />
              <h3 className="benefit-card-title">Professional Branding</h3>
              <p className="benefit-card-desc">Look internship-ready instantly.</p>
            </div>

            {/* Card 3 */}
            <div className="card-standard">
              <RefreshCw className="benefit-card-icon" size={32} />
              <h3 className="benefit-card-title">Auto Updates</h3>
              <p className="benefit-card-desc">Portfolio evolves with your career.</p>
            </div>

            {/* Card 4 */}
            <div className="card-standard">
              <Eye className="benefit-card-icon" size={32} />
              <h3 className="benefit-card-title">Better Visibility</h3>
              <p className="benefit-card-desc">Showcase projects beautifully.</p>
            </div>

            {/* Card 5 */}
            <div className="card-standard">
              <Sparkles className="benefit-card-icon" size={32} />
              <h3 className="benefit-card-title">AI Generated Content</h3>
              <p className="benefit-card-desc">Smart project summaries.</p>
            </div>

            {/* Card 6 */}
            <div className="card-standard">
              <Globe className="benefit-card-icon" size={32} />
              <h3 className="benefit-card-title">Share Anywhere</h3>
              <p className="benefit-card-desc">One link for everything.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section (Interactive Layout) */}
      <section className="section portfolio-preview-section" id="examples">
        <div className="container">
          <div className="section-header">
            <span className="small-label">Portfolio Preview</span>
            <h2 className="section-title">See what your future portfolio looks like</h2>
            <p className="body-large" style={{ marginTop: '16px' }}>
              Interact with the preview tabs below to see how different projects adapt the site mockup.
            </p>
          </div>

          {/* Large Portfolio Showcase Container */}
          <div className="portfolio-layout-wrapper">
            <div className="portfolio-nav-bar">
              <span className="portfolio-nav-logo">AM</span>
              <div className="portfolio-nav-links">
                <span>About</span>
                <span className="active" style={{ color: 'var(--color-accent)' }}>Projects</span>
                <span>Skills</span>
                <span>Experience</span>
                <span>Contact</span>
              </div>
              <button className="portfolio-btn-cv">Download CV</button>
            </div>

            <div className="portfolio-preview-grid">
              {/* Left Column stats */}
              <div className="portfolio-preview-col">
                <div className="portfolio-stat-card">
                  <div className="portfolio-stat-val">{projectsData[activeProject].stats.projects}</div>
                  <div className="portfolio-stat-lbl">Projects</div>
                </div>
                <div className="portfolio-stat-card">
                  <div className="portfolio-stat-val">{projectsData[activeProject].stats.certs}</div>
                  <div className="portfolio-stat-lbl">Certifications</div>
                </div>
              </div>

              {/* Center Main Card */}
              <div className="portfolio-main-profile">
                <div className="portfolio-profile-info">
                  <div className="portfolio-avatar-container">
                    <div className="portfolio-avatar-large"></div>
                    <div>
                      <h3 className="portfolio-name">Alex Morgan</h3>
                      <p className="portfolio-title">Full Stack Developer</p>
                    </div>
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ color: 'white', fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>
                      {projectsData[activeProject].title}
                    </h4>
                    <span style={{ fontSize: '13px', background: 'rgba(255,255,255,0.08)', color: 'var(--color-accent)', padding: '4px 10px', borderRadius: '4px', fontWeight: 600 }}>
                      {projectsData[activeProject].role}
                    </span>
                  </div>

                  <p className="portfolio-bio">
                    {projectsData[activeProject].desc}
                  </p>

                  <div style={{ display: 'flex', gap: '8px', marginTop: '20px', flexWrap: 'wrap' }}>
                    {projectsData[activeProject].tags.map((tag, i) => (
                      <span key={i} className="mockup-tag" style={{ background: 'rgba(27,170,156,0.15)', color: 'var(--color-accent)', padding: '4px 10px', borderRadius: '4px' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* SVG/CSS Abstract Glowing Blob Graphic */}
                <div className="portfolio-blob-visual">
                  <div className="portfolio-blob" style={{ background: projectsData[activeProject].gradient }}></div>
                </div>
              </div>

              {/* Right Column stats */}
              <div className="portfolio-preview-col">
                <div className="portfolio-stat-card">
                  <div className="portfolio-stat-val">{projectsData[activeProject].stats.skills}</div>
                  <div className="portfolio-stat-lbl">Skills</div>
                </div>
                <div className="portfolio-stat-card">
                  <div className="portfolio-stat-val">{projectsData[activeProject].stats.internships}</div>
                  <div className="portfolio-stat-lbl">Internships</div>
                </div>
              </div>
            </div>

            {/* Project Tabs Selectors */}
            <div style={{ padding: '0 32px 32px' }}>
              <h4 className="portfolio-projects-title">Featured Projects</h4>
              <div className="portfolio-project-tabs">
                <div
                  className={`portfolio-tab-btn ${activeProject === 'nexacare' ? 'active' : ''}`}
                  onClick={() => setActiveProject('nexacare')}
                >
                  <div className="tab-btn-title">NexaCare</div>
                  <div className="tab-btn-desc">Health Platform</div>
                </div>

                <div
                  className={`portfolio-tab-btn ${activeProject === 'flowdash' ? 'active' : ''}`}
                  onClick={() => setActiveProject('flowdash')}
                >
                  <div className="tab-btn-title">FlowDash</div>
                  <div className="tab-btn-desc">Analytics Dashboard</div>
                </div>

                <div
                  className={`portfolio-tab-btn ${activeProject === 'taskly' ? 'active' : ''}`}
                  onClick={() => setActiveProject('taskly')}
                >
                  <div className="tab-btn-title">Taskly</div>
                  <div className="tab-btn-desc">Productivity App</div>
                </div>

                <div
                  className={`portfolio-tab-btn ${activeProject === 'devconnect' ? 'active' : ''}`}
                  onClick={() => setActiveProject('devconnect')}
                >
                  <div className="tab-btn-title">DevConnect</div>
                  <div className="tab-btn-desc">Developer Platform</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="section pricing-section" id="pricing">
        <div className="container">
          <div className="section-header">
            <span className="small-label">Pricing Plans</span>
            <h2 className="section-title">Simple pricing for every stage</h2>
          </div>

          <div className="pricing-grid">
            {/* Starter Free */}
            <div className="pricing-card">
              <div className="pricing-header">
                <span className="pricing-plan-name">Starter</span>
                <div className="pricing-price">Free</div>
                <p className="pricing-desc">Perfect for getting started and setting up your first page.</p>
              </div>
              <ul className="pricing-features">
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Basic Portfolio Layout</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>1 Resume Upload</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>5 Projects Showcase</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Community Support</span>
                </li>
              </ul>
              <button className="pricing-btn">Get started</button>
            </div>

            {/* Pro $5/month */}
            <div className="pricing-card popular">
              <span className="popular-badge">Most Popular</span>
              <div className="pricing-header">
                <span className="pricing-plan-name">Pro</span>
                <div className="pricing-price">$5<span>/ month</span></div>
                <p className="pricing-desc">Everything you need to stand out to recruiters and managers.</p>
              </div>
              <ul className="pricing-features">
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Unlimited Projects</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Custom Premium Themes</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Portfolio Analytics & Views</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Connect Custom Domain</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Priority Helpdesk Support</span>
                </li>
              </ul>
              <button className="pricing-btn">Start free trial</button>
            </div>

            {/* Premium $12/month */}
            <div className="pricing-card">
              <div className="pricing-header">
                <span className="pricing-plan-name">Premium</span>
                <div className="pricing-price">$12<span>/ month</span></div>
                <p className="pricing-desc">For active job seekers who want maximal advantage and reach.</p>
              </div>
              <ul className="pricing-features">
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>AI Career Insights & Resume Tailoring</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Advanced Hiring Manager Analytics</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Custom Webhook Integrations</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>24/7 Dedicated Support Line</span>
                </li>
                <li className="pricing-feature-item">
                  <Check size={16} className="pricing-check-icon" />
                  <span>Early Access Features</span>
                </li>
              </ul>
              <button className="pricing-btn">Start free trial</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section" id="about">
        <div className="container">
          <div className="footer-top">

            {/* Column 1: Brand */}
            <div className="footer-brand">
              <div className="footer-brand-logo">
                <div className="logo-placeholder" style={{ background: 'var(--color-accent)' }}>A</div>
                <span className="logo-text" style={{ color: 'white' }}>alterious.ai</span>
              </div>
              <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                Your world. Connected. <br />
                Your story. Elevated.
              </p>
              <div className="footer-social-links">
                <a href="#linkedin" className="footer-social-btn"><Linkedin size={16} fill="white" /></a>
                <a href="#github" className="footer-social-btn"><Github size={16} /></a>
                <a href="#instagram" className="footer-social-btn"><Instagram size={16} /></a>
                <a href="#twitter" className="footer-social-btn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Product */}
            <div>
              <h4 className="footer-links-title">Product</h4>
              <ul className="footer-links-list">
                <li><a href="#features">Features</a></li>
                <li><a href="#examples">Examples</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#how-it-works">How it works</a></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h4 className="footer-links-title">Company</h4>
              <ul className="footer-links-list">
                <li><a href="#about">About</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Column 4: Resources */}
            <div>
              <h4 className="footer-links-title">Resources</h4>
              <ul className="footer-links-list">
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#help">Help Center</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms of Service</a></li>
              </ul>
            </div>

            {/* Column 5: Newsletter */}
            <div className="footer-newsletter">
              <h4 className="newsletter-title">Stay updated</h4>
              <p className="newsletter-desc">Get tips, updates, and student opportunities straight to your inbox.</p>

              {emailSubmitted ? (
                <div style={{ color: 'var(--color-accent)', fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Check size={16} /> Thank you! You've been subscribed.
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="newsletter-input"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    <Mail size={16} />
                  </button>
                </form>
              )}
            </div>

          </div>

          <div className="footer-bottom">
            <span>© 2024 alterious.ai — All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
