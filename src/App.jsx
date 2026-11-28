import { useState, useEffect } from 'react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState('light');
  const email = "aldho.development@gmail.com";

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const projects = [
    {
      id: 1,
      title: "DVF Plumbing & Gas",
      location: "Ellenbrook, Western Australia",
      pill: "DVF PLUMBING",
      bgAccent: "#E5F77D",
      tags: ["React 19", "Vite", "Local SEO", "High Conversion"],
      description: "Western Australia's premier licensed plumbing & gas platform. Engineered for maximum quote conversions and local search dominance.",
      image: "/dvf.jpg",
      liveUrl: "https://dvfplumbing.pages.dev/",
      metrics: "100% Lighthouse • Instant Quote Flow"
    },
    {
      id: 2,
      title: "Lowtide Plumbing & Gasfitting",
      location: "Geelong & Armstrong Creek, Victoria",
      pill: "LOWTIDE GAS",
      bgAccent: "#38BDF8",
      tags: ["React", "Vanilla CSS", "Mobile First", "0.4s TTI"],
      description: "Sleek service portal for Geelong & Armstrong Creek. Features instant booking components and zero layout shift on mobile devices.",
      image: "/lowtide.jpg",
      liveUrl: "https://lowtide-plumbing.pages.dev/",
      metrics: "0.4s TTI • Zero Cumulative Layout Shift"
    },
    {
      id: 3,
      title: "Sheet Hot Roofing",
      location: "Melbourne, Australia",
      pill: "SHEET HOT ROOFING",
      bgAccent: "#FB923C",
      tags: ["HTML5", "Modern CSS", "Micro-Interactions", "Lead Capture"],
      description: "High-impact trade website for Melbourne Colorbond roofing specialists with prominent CTAs and instant quote dispatch.",
      image: "/sheethot.jpg",
      liveUrl: "https://sheet-hot-roofing-18n.pages.dev/",
      metrics: "<400ms First Contentful Paint"
    }
  ];

  const internationalPerks = [
    {
      num: "01",
      title: "Async-First Communication",
      desc: "Fast, clear collaboration across international timezones. High-resolution Loom walk-throughs, immediate staging links, and crystal-clear sprint updates."
    },
    {
      num: "02",
      title: "Sub-500ms Edge Architecture",
      desc: "Zero bloated WordPress themes. We handcraft bespoke React 19 + Vite web apps distributed globally on edge CDN nodes for instantaneous loading."
    },
    {
      num: "03",
      title: "Built for Lead Conversion",
      desc: "Every layout, button, and typography choice is engineered to convert incoming traffic into booked jobs, client inquiries, and high-value contracts."
    }
  ];

  return (
    <div className="site-wrapper">
      {/* Live Animated Background Layer */}
      <div className="ambient-bg-layer" aria-hidden="true">
        <div className="ambient-dot-grid"></div>
        <div className="ambient-orb ambient-orb-1"></div>
        <div className="ambient-orb ambient-orb-2"></div>
        <div className="ambient-orb ambient-orb-3"></div>
      </div>

      {/* Floating Status Badge (Top Right) */}
      <div className="floating-avatar">
        <span className="status-dot"></span>
        <span>Open for Global Projects</span>
      </div>

      {/* Floating Theme Palette Toggle (Bottom Right - Spencer Gabor Signature) */}
      <button 
        onClick={toggleTheme} 
        className="floating-theme-toggle" 
        title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
        aria-label="Toggle Theme"
      >
        {theme === 'light' ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        )}
      </button>

      {/* Top Meta Bar: Worldwide Only as requested */}
      <header className="top-meta-bar">
        <div className="meta-location">WORLDWIDE</div>
        <div>
          <a href={`mailto:${email}`} className="meta-email-link">{email}</a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-wrapper">
        <div className="container">
          <h1 className="hero-main-title">ALDHODEV</h1>

          {/* Spencer Gabor Style: Balanced, Fanned Card Showcase */}
          <div className="tilted-stack-container">
            <div className="tilted-fan-row">
              {/* Card 1: DVF Plumbing */}
              <a
                href={projects[0].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fanned-card fanned-card-1"
                title={`${projects[0].title} — Live Site`}
              >
                <div className="fanned-card-inner" style={{ background: '#E4F67B' }}>
                  <div className="fanned-img-box">
                    <img src={projects[0].image} alt={projects[0].title} className="fanned-img" />
                  </div>
                  <div className="fanned-badge">{projects[0].pill}</div>
                </div>
              </a>

              {/* Card 2: Lowtide Gas */}
              <a
                href={projects[1].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fanned-card fanned-card-2"
                title={`${projects[1].title} — Live Site`}
              >
                <div className="fanned-card-inner" style={{ background: '#38BDF8' }}>
                  <div className="fanned-img-box">
                    <img src={projects[1].image} alt={projects[1].title} className="fanned-img" />
                  </div>
                  <div className="fanned-badge">{projects[1].pill}</div>
                </div>
              </a>

              {/* Card 3: Sheet Hot Roofing */}
              <a
                href={projects[2].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fanned-card fanned-card-3"
                title={`${projects[2].title} — Live Site`}
              >
                <div className="fanned-card-inner" style={{ background: '#FB923C' }}>
                  <div className="fanned-img-box">
                    <img src={projects[2].image} alt={projects[2].title} className="fanned-img" />
                  </div>
                  <div className="fanned-badge">{projects[2].pill}</div>
                </div>
              </a>

              {/* Card 4: Signature Spencer Gabor Styled Statement Card */}
              <div className="fanned-card fanned-card-4">
                <div className="fanned-card-inner fanned-stat-card">
                  <div className="stat-card-badge">STANDARD</div>
                  <div className="stat-card-number">0.4s</div>
                  <div className="stat-card-label">AVERAGE TTI</div>
                  <div className="stat-card-sub">ZERO TEMPLATE BLOAT</div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="hero-ghost-title">WEB STUDIO & DIGITAL EXPERIENCES</h2>

          {/* Capabilities & Ticker */}
          <div className="clients-section">
            <div className="clients-title">CAPABILITIES & STANDARDS INCLUDE</div>
            <div className="clients-list">
              <span>REACT 19</span>
              <span className="dot-sep">•</span>
              <span>VITE & NEXT.JS</span>
              <span className="dot-sep">•</span>
              <span>&lt;500MS LOAD TIME</span>
              <span className="dot-sep">•</span>
              <span>LOCAL SEO DOMINANCE</span>
              <span className="dot-sep">•</span>
              <span>AUSTRALIA & GLOBAL TRADES</span>
              <span className="dot-sep">•</span>
              <span>ZERO TEMPLATE BLOAT</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work (Spencer Gabor 3-Column Pill Showcase) */}
      <section id="work" className="featured-section">
        <div className="container">
          <div className="section-header-sg">
            <h2>FEATURED WORK</h2>
            <p>Select recent and notable projects built for international clients</p>
          </div>

          <div className="featured-grid">
            {projects.map((item) => (
              <div key={item.id} className="featured-card">
                <a 
                  href={item.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="featured-card-media"
                >
                  <img src={item.image} alt={item.title} className="featured-card-img" />
                </a>

                {/* Pill Tag */}
                <div className="featured-pill">{item.pill}</div>

                <div style={{ marginTop: '0.6rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    {item.title}
                  </h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-faded)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.2rem' }}>
                    {item.location}
                  </div>
                </div>

                <p className="featured-card-desc">{item.description}</p>

                <a 
                  href={item.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="featured-live-btn"
                >
                  <span>Launch Live Site</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why International Clients Choose aldhodev */}
      <section className="international-section">
        <div className="container">
          <div className="section-header-sg" style={{ marginBottom: '2.5rem' }}>
            <h2>WHY GLOBAL CLIENTS CHOOSE US</h2>
            <p>Engineered for high-performing overseas execution and dependable communication</p>
          </div>

          <div className="advantage-grid">
            {internationalPerks.map((perk, i) => (
              <div key={i} className="advantage-card">
                <div className="advantage-num">{perk.num}</div>
                <h3>{perk.title}</h3>
                <p>{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More Work / Specs */}
      <section className="more-work-section">
        <div className="container">
          <div className="section-header-sg">
            <h2>MORE WORK & SPECS</h2>
            <p>Inspect the engineering benchmarks & live deployments</p>
          </div>

          <div className="more-work-grid">
            {projects.map((p) => (
              <div key={p.id} className="vault-item">
                <div className="vault-item-media">
                  <img src={p.image} alt={p.title} className="vault-item-img" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700 }}>{p.title}</h3>
                <div className="vault-tag-row">
                  {p.tags.map((t, idx) => (
                    <span key={idx} className="vault-tag">{t}</span>
                  ))}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flexGrow: 1 }}>
                  {p.metrics}
                </p>
                <a 
                  href={p.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-pill btn-pill-outline" 
                  style={{ textAlign: 'center', display: 'block' }}
                >
                  View Deployment ➔
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Giant Spencer Gabor Contact Section */}
      <footer id="contact" className="contact-section-sg">
        <div className="container">
          <h2 className="contact-giant-title">CONTACT</h2>

          <div className="contact-sub-content">
            <div className="contact-email-btn-box">
              <span className="contact-email-text">{email}</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={handleCopy} 
                  className="btn-pill btn-pill-outline"
                >
                  {copied ? '✓ Copied' : 'Copy Email'}
                </button>
                <a 
                  href={`mailto:${email}`} 
                  className="btn-pill btn-pill-primary"
                >
                  Send Email ➔
                </a>
              </div>
            </div>

            <div className="contact-social-links">
              <a href="https://github.com/Mridhohm/aldhodev" target="_blank" rel="noopener noreferrer" className="contact-social-link">GITHUB REPO</a>
              <a href={`mailto:${email}`} className="contact-social-link">DIRECT EMAIL</a>
              <a href="#work" className="contact-social-link">SELECTED WORKS</a>
            </div>

            <div className="contact-copyright">
              ALL RIGHTS RESERVED © {new Date().getFullYear()} ALDHODEV STUDIO • HIGH-PERFORMANCE WEB ENGINEERING
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
