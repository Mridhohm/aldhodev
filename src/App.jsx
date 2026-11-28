import { useState, useEffect } from 'react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState('light');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -400, y: -400 });

  // Live World Clocks (Singapore, Sydney, London, New York)
  const [clocks, setClocks] = useState({
    sg: '--:--',
    syd: '--:--',
    lon: '--:--',
    nyc: '--:--'
  });

  const email = "aldho.development@gmail.com";

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Live Ticking Clocks for Global Clients
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setClocks({
        sg: now.toLocaleTimeString('en-US', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hour12: false }),
        syd: now.toLocaleTimeString('en-US', { timeZone: 'Australia/Sydney', hour: '2-digit', minute: '2-digit', hour12: false }),
        lon: now.toLocaleTimeString('en-US', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false }),
        nyc: now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false })
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Track scroll progress for sleek top progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;
      setScrollProgress(scroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track cursor position for smooth interactive ambient spotlight
  useEffect(() => {
    let rafId;
    const handlePointerMove = (e) => {
      rafId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  // 1. Featured Work (2 Highlighted Flagship Websites)
  const featuredProjects = [
    {
      id: "featured-1",
      title: "Dil's Cafe",
      location: "Artisan Bakery & Cafe",
      pill: "DIL'S CAFE",
      tags: ["Web Design", "Digital Menu", "Responsive UI"],
      description: "A warm, welcoming website and interactive digital menu crafted for an artisan bakery cafe. Built with rich visual storytelling, thoughtful typography, and a seamless mobile browsing experience.",
      image: "/dilscafe.jpg",
      liveUrl: "https://dilscafe.pages.dev/",
      highlight: "Curated Artisan Menu • Table Inquiries"
    },
    {
      id: "featured-2",
      title: "Indonesia Bolehh!!",
      location: "Lucky Plaza · Orchard Road, Singapore",
      pill: "INDOBOLEH",
      tags: ["F&B Collective", "Singapore", "Brand Portal"],
      description: "The digital home for Singapore's iconic Indonesian food hall at Lucky Plaza. Bringing 5 heritage culinary stalls together with clear takeaway and delivery access in one vibrant hub.",
      image: "/indoboleh.jpg",
      liveUrl: "https://indobolehhh.pages.dev/",
      highlight: "5 Heritage Stalls • Direct Delivery Links"
    }
  ];

  // 2. More Work (Commercial Trade & Service Websites)
  const moreProjects = [
    {
      id: "vault-1",
      title: "DVF Plumbing & Gas",
      location: "Western Australia",
      browserUrl: "dvfplumbing.pages.dev",
      pill: "DVF PLUMBING",
      tags: ["Web Development", "Trade Services", "Responsive"],
      description: "A clean, dependable commercial website built for licensed trade contractors in Ellenbrook, focused on clear service listings and instant mobile inquiries.",
      image: "/dvf.jpg",
      liveUrl: "https://dvfplumbing.pages.dev/",
      highlight: "Licensed Plumber & Gas • Ellenbrook WA"
    },
    {
      id: "vault-2",
      title: "Lowtide Gas & Plumbing",
      location: "Geelong & Surf Coast, Victoria",
      browserUrl: "lowtide-plumbing.pages.dev",
      pill: "LOWTIDE GAS",
      tags: ["Commercial Web", "Local Contractor", "Mobile First"],
      description: "Contemporary web identity and service booking portal for residential gasfitters across Geelong, designed for fast mobile loading and clear emergency contact.",
      image: "/lowtide.jpg",
      liveUrl: "https://lowtide-plumbing.pages.dev/",
      highlight: "Gasfitting & Plumbing • Victoria"
    },
    {
      id: "vault-3",
      title: "Sheet Hot Roofing",
      location: "Melbourne, Australia",
      browserUrl: "sheet-hot-roofing-18n.pages.dev",
      pill: "SHEET HOT ROOFING",
      tags: ["Trade Web", "Project Showcase", "Custom CSS"],
      description: "Bold digital presence for Melbourne Colorbond roofing specialists, highlighting past residential projects, service specialties, and direct quote requests.",
      image: "/sheethot.jpg",
      liveUrl: "https://sheet-hot-roofing-18n.pages.dev/",
      highlight: "Colorbond Roofing • Melbourne"
    }
  ];

  // Studio Approach / Capabilities
  const studioApproach = [
    {
      num: "01",
      title: "Design with Character",
      desc: "Every business has its own unique story. We avoid generic templates to craft bespoke visual layouts, rich typography, and memorable interactive details tailored to your brand."
    },
    {
      num: "02",
      title: "Fast & Purpose-Built Code",
      desc: "We write clean, lightweight modern code from scratch. No bloated theme builders or slow plugins—just durable, responsive websites that load effortlessly on any device."
    },
    {
      num: "03",
      title: "Direct & Clear Collaboration",
      desc: "You work directly with the designers and developers building your website. Clear milestones, live staging links throughout the process, and dependable communication."
    }
  ];

  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent("Project Inquiry via aldhodev.tech")}&body=${encodeURIComponent("Hi Aldho,\n\nI'd like to talk about an upcoming project.\n\n- Project type:\n- Target timeline:\n\nLooking forward to hearing from you!\n")}`;

  return (
    <div className="site-wrapper">
      {/* Sleek Top Scroll Progress Bar */}
      <div 
        className="scroll-progress-bar" 
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      {/* Interactive Cursor Spotlight (Monochrome Ambient Glow) */}
      <div 
        className="mouse-spotlight" 
        style={{ 
          left: `${mousePos.x}px`, 
          top: `${mousePos.y}px` 
        }} 
        aria-hidden="true"
      />

      {/* Live Animated Background Layer: Retained Monochrome Black/Charcoal Orbs */}
      <div className="ambient-bg-layer" aria-hidden="true">
        <div className="ambient-dot-grid"></div>
        <div className="ambient-orb ambient-orb-1"></div>
        <div className="ambient-orb ambient-orb-2"></div>
        <div className="ambient-orb ambient-orb-3"></div>
      </div>

      {/* High-Impact Sticky Navigation Bar */}
      <header className="sticky-navbar">
        <div className="navbar-container">
          <a href="#" className="navbar-brand">
            <span className="brand-dot"></span>
            <span className="brand-name">aldhodev</span>
          </a>

          {/* Live World Clocks (Ticking Time in Major Client Markets) */}
          <div className="world-clocks-bar">
            <div className="clock-item">
              <span className="clock-city">SGT</span>
              <span className="clock-time">{clocks.sg}</span>
            </div>
            <span className="clock-divider">/</span>
            <div className="clock-item">
              <span className="clock-city">SYD</span>
              <span className="clock-time">{clocks.syd}</span>
            </div>
            <span className="clock-divider">/</span>
            <div className="clock-item">
              <span className="clock-city">LON</span>
              <span className="clock-time">{clocks.lon}</span>
            </div>
            <span className="clock-divider">/</span>
            <div className="clock-item">
              <span className="clock-city">NYC</span>
              <span className="clock-time">{clocks.nyc}</span>
            </div>
          </div>

          <div className="navbar-actions">
            <a href="#work" className="nav-text-link">Work</a>
            <a href="#approach" className="nav-text-link">Approach</a>
            <a href="#contact" className="nav-cta-btn">Let's Talk</a>
          </div>
        </div>
      </header>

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

      {/* Top Meta Bar: Clean Worldwide Header */}
      <div className="top-meta-bar">
        <div className="meta-location">WORLDWIDE STUDIO</div>
        <div>
          <a href={`mailto:${email}`} className="meta-email-link">{email}</a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-wrapper">
        <div className="container">
          <h1 className="hero-main-title">ALDHODEV</h1>

          {/* Spencer Gabor Style: Balanced, Fanned Card Showcase with Live Bobbing */}
          <div className="tilted-stack-container">
            <div className="tilted-fan-row">
              {/* Card 1: Dil's Cafe */}
              <a
                href="https://dilscafe.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="fanned-card fanned-card-1"
                title="Dil's Cafe — Live Site"
              >
                <div className="fanned-card-inner">
                  <div className="fanned-img-box">
                    <img src="/dilscafe.jpg" alt="Dil's Cafe" className="fanned-img" />
                  </div>
                  <div className="fanned-badge">DIL'S CAFE</div>
                </div>
              </a>

              {/* Card 2: Indonesia Bolehh */}
              <a
                href="https://indobolehhh.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="fanned-card fanned-card-2"
                title="Indonesia Bolehh — Live Site"
              >
                <div className="fanned-card-inner">
                  <div className="fanned-img-box">
                    <img src="/indoboleh.jpg" alt="Indonesia Bolehh" className="fanned-img" />
                  </div>
                  <div className="fanned-badge">INDOBOLEH</div>
                </div>
              </a>

              {/* Card 3: DVF Plumbing */}
              <a
                href="https://dvfplumbing.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="fanned-card fanned-card-3"
                title="DVF Plumbing & Gas — Live Site"
              >
                <div className="fanned-card-inner">
                  <div className="fanned-img-box">
                    <img src="/dvf.jpg" alt="DVF Plumbing" className="fanned-img" />
                  </div>
                  <div className="fanned-badge">DVF PLUMBING</div>
                </div>
              </a>

              {/* Card 4: Spencer Gabor Styled Studio Statement Card */}
              <div className="fanned-card fanned-card-4">
                <div className="fanned-card-inner fanned-stat-card">
                  <div className="statement-card-label">THE STUDIO</div>
                  <div className="statement-card-quote">Thoughtful design. Clean code. No fluff.</div>
                  <div className="statement-card-sub">EST. 2026 • WORLDWIDE</div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="hero-ghost-title">WEB STUDIO & DIGITAL EXPERIENCES</h2>

          {/* Spencer Gabor Authentic Clients Include Section */}
          <div className="clients-section">
            <div className="clients-title">CLIENTS & COLLABORATIONS</div>
            <div className="clients-list">
              <span>DIL'S CAFE</span>
              <span className="dot-sep">•</span>
              <span>INDOBOLEH SINGAPORE</span>
              <span className="dot-sep">•</span>
              <span>DVF PLUMBING WA</span>
              <span className="dot-sep">•</span>
              <span>LOWTIDE GAS</span>
              <span className="dot-sep">•</span>
              <span>SHEET HOT ROOFING</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work: 2 Flagship Projects (Dil's Cafe & Indonesia Bolehh) */}
      <section id="work" className="featured-section">
        <div className="container">
          <div className="section-header-sg">
            <h2>FEATURED WORK</h2>
            <p>Recent websites designed and built for independent brands and venues</p>
          </div>

          <div className="featured-grid-2">
            {featuredProjects.map((item) => (
              <div key={item.id} className="featured-card">
                <a 
                  href={item.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="featured-card-media"
                >
                  <img src={item.image} alt={item.title} className="featured-card-img" />
                  <div className="card-shine-effect"></div>
                </a>

                {/* Pill Tag */}
                <div className="featured-pill">{item.pill}</div>

                <div style={{ marginTop: '0.85rem' }}>
                  <h3 className="featured-card-title">{item.title}</h3>
                  <div className="featured-card-loc">{item.location}</div>
                </div>

                <div className="vault-tag-row" style={{ justifyContent: 'center', marginTop: '0.6rem' }}>
                  {item.tags.map((t, idx) => (
                    <span key={idx} className="vault-tag">{t}</span>
                  ))}
                </div>

                <p className="featured-card-desc">{item.description}</p>

                <a 
                  href={item.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="featured-live-btn"
                >
                  <span>Visit Website</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Approach Section */}
      <section id="approach" className="international-section">
        <div className="container">
          <div className="section-header-sg" style={{ marginBottom: '2.5rem' }}>
            <h2>OUR APPROACH</h2>
            <p>How we design and build websites with craft, intention, and longevity</p>
          </div>

          <div className="advantage-grid">
            {studioApproach.map((item, i) => (
              <div key={i} className="advantage-card">
                <div className="advantage-num">{item.num}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More Work / Archive (Polished Browser-Framed Thumbnails) */}
      <section className="more-work-section">
        <div className="container">
          <div className="section-header-sg">
            <h2>MORE PROJECTS</h2>
            <p>Selected commercial websites and client builds</p>
          </div>

          <div className="more-work-grid">
            {moreProjects.map((p) => (
              <div key={p.id} className="vault-item">
                {/* Clean Browser Mockup Frame for thumbnail */}
                <div className="browser-mockup">
                  <div className="browser-topbar">
                    <div className="browser-dots">
                      <span className="b-dot b-dot-red"></span>
                      <span className="b-dot b-dot-yellow"></span>
                      <span className="b-dot b-dot-green"></span>
                    </div>
                    <div className="browser-url-pill">{p.browserUrl}</div>
                  </div>
                  <div className="vault-item-media">
                    <img src={p.image} alt={p.title} className="vault-item-img" />
                  </div>
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700 }}>
                    {p.title}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-faded)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.2rem' }}>
                    {p.location}
                  </div>
                </div>

                <div className="vault-tag-row">
                  {p.tags.map((t, idx) => (
                    <span key={idx} className="vault-tag">{t}</span>
                  ))}
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem', flexGrow: 1, lineHeight: '1.5' }}>
                  {p.description}
                </p>

                <a 
                  href={p.liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-pill btn-pill-outline" 
                  style={{ textAlign: 'center', display: 'block' }}
                >
                  Visit Website ↗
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

          {/* Clean Studio Contact Card */}
          <div className="contact-card-box">
            <div className="contact-tag">START A PROJECT</div>
            <h3 className="contact-card-headline">Let's build something remarkable together.</h3>
            <p className="contact-card-sub">
              Whether you have an upcoming project, need a complete digital redesign, or simply want to talk through an idea—our inbox is always open.
            </p>

            <div className="contact-details-grid">
              <div className="contact-detail-item">
                <span className="detail-label">DIRECT EMAIL</span>
                <span className="detail-value">{email}</span>
              </div>
              <div className="contact-detail-item">
                <span className="detail-label">AVAILABILITY</span>
                <span className="detail-value">Open for new projects</span>
              </div>
              <div className="contact-detail-item">
                <span className="detail-label">LOCATION</span>
                <span className="detail-value">Indonesia • Worldwide</span>
              </div>
            </div>
          </div>

          <div className="contact-sub-content">
            <div className="contact-email-btn-box">
              <span className="contact-email-text">{email}</span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button 
                  onClick={handleCopy} 
                  className="btn-pill btn-pill-outline"
                >
                  {copied ? '✓ Copied' : 'Copy Email'}
                </button>
                <a 
                  href={mailtoLink} 
                  className="btn-pill btn-pill-primary"
                >
                  Send Email ➔
                </a>
              </div>
            </div>

            <div className="contact-social-links">
              <a href="https://github.com/Mridhohm/aldhodev" target="_blank" rel="noopener noreferrer" className="contact-social-link">GITHUB</a>
              <a href={`mailto:${email}`} className="contact-social-link">EMAIL</a>
              <a href="#work" className="contact-social-link">SELECTED WORK</a>
              <a href="#" className="contact-social-link">BACK TO TOP ↑</a>
            </div>

            <div className="contact-copyright">
              © {new Date().getFullYear()} ALDHODEV STUDIO • INDEPENDENT WEB DESIGN & DEVELOPMENT
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
