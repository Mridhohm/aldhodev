import { useState, useEffect } from 'react';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState('light');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -400, y: -400 });

  // Interactive Project Inquiry state
  const [selectedService, setSelectedService] = useState('Custom Web Application');
  const [selectedTimeline, setSelectedTimeline] = useState('2-3 Weeks');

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
      location: "Handcrafted Bakes & Artisan Coffee",
      pill: "DIL'S CAFE",
      tags: ["Artisan F&B", "Interactive Menu", "Tailwind CSS", "High Conversion"],
      description: "Modern dining and cafe portal designed for handcrafted bakes and artisan coffee. Features curated interactive menus, warm aesthetic storytelling, and frictionless table bookings.",
      image: "/dilscafe.jpg",
      liveUrl: "https://dilscafe.pages.dev/",
      metrics: "<450ms Load Speed • Mobile Ordering Flow"
    },
    {
      id: "featured-2",
      title: "Indonesia Bolehh!!",
      location: "Lucky Plaza, Orchard Road · Singapore",
      pill: "INDOBOLEH",
      tags: ["F&B Collective", "Singapore", "Street Food", "High Traffic"],
      description: "Singapore's premier Indonesian street food collective portal. Showcases 5 iconic heritage stalls under one roof with prominent order delivery integrations and store locator.",
      image: "/indoboleh.jpg",
      liveUrl: "https://indobolehhh.pages.dev/",
      metrics: "5 Iconic Stalls • Instant Delivery Dispatch"
    }
  ];

  // 2. More Work / Prototype Vault (International Trade & Service Platforms)
  const moreProjects = [
    {
      id: "vault-1",
      title: "DVF Plumbing & Gas",
      location: "Ellenbrook, Western Australia",
      browserUrl: "dvfplumbing.pages.dev",
      pill: "DVF PLUMBING",
      tags: ["React 19", "Vite", "Local SEO", "High Conversion"],
      description: "Western Australia's premier licensed plumbing & gas platform. Engineered for maximum quote conversions and local search dominance.",
      image: "/dvf.jpg",
      liveUrl: "https://dvfplumbing.pages.dev/",
      metrics: "100% Lighthouse Score • Instant Quote Flow"
    },
    {
      id: "vault-2",
      title: "Lowtide Plumbing & Gasfitting",
      location: "Geelong & Armstrong Creek, Victoria",
      browserUrl: "lowtide-plumbing.pages.dev",
      pill: "LOWTIDE GAS",
      tags: ["React", "Vanilla CSS", "Mobile First", "0.4s TTI"],
      description: "Sleek service portal for Geelong & Armstrong Creek. Features instant booking components and zero layout shift on mobile devices.",
      image: "/lowtide.jpg",
      liveUrl: "https://lowtide-plumbing.pages.dev/",
      metrics: "0.4s TTI • Zero Cumulative Layout Shift"
    },
    {
      id: "vault-3",
      title: "Sheet Hot Roofing",
      location: "Melbourne, Australia",
      browserUrl: "sheet-hot-roofing-18n.pages.dev",
      pill: "SHEET HOT ROOFING",
      tags: ["HTML5", "Modern CSS", "Micro-Interactions", "Lead Capture"],
      description: "High-impact trade website for Melbourne Colorbond roofing specialists with prominent CTAs and instant quote dispatch.",
      image: "/sheethot.jpg",
      liveUrl: "https://sheet-hot-roofing-18n.pages.dev/",
      metrics: "<400ms First Contentful Paint • Lead Capture"
    }
  ];

  const internationalPerks = [
    {
      num: "01",
      title: "Async-First & Global Reach",
      desc: "Streamlined collaboration across US, Australia, Singapore, and European timezones. Crystal-clear Loom video walk-throughs, continuous staging links, and transparent milestones."
    },
    {
      num: "02",
      title: "Sub-500ms Edge Performance",
      desc: "Zero bloated WordPress themes. We handcraft bespoke React 19 + Vite web apps deployed on global edge CDN nodes for lightning-fast loads worldwide."
    },
    {
      num: "03",
      title: "Engineered for Conversion",
      desc: "Every visual hierarchy, CTA placement, and typography choice is designed to convert visitors into booked client consultations, diners, and high-ticket service quotes."
    }
  ];

  const marqueeItems = [
    "WORLDWIDE CLIENTS",
    "0.4s AVERAGE TTI",
    "100% LIGHTHOUSE SCORE",
    "REACT 19 ARCHITECTURE",
    "ZERO TEMPLATE BLOAT",
    "HIGH-CONVERSION DESIGN",
    "AUSTRALIA & SINGAPORE CLIENTS",
    "EDGE CDN SPEED",
    "LOCAL SEARCH DOMINANCE"
  ];

  // Dynamic Mailto for client inquiry
  const inquiryMailto = `mailto:${email}?subject=${encodeURIComponent(`Project Inquiry: ${selectedService}`)}&body=${encodeURIComponent(`Hi Aldho,\n\nI am interested in collaborating on a project.\n\n- Scope: ${selectedService}\n- Estimated Timeline: ${selectedTimeline}\n\nLooking forward to hearing from you!\n`)}`;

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

      {/* High-Impact Dazzling Sticky Navigation Bar */}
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
            <a href="#proof" className="nav-text-link">Proof</a>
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
        <div className="meta-status-pill">
          <span className="status-dot"></span>
          <span>AVAILABLE FOR SELECT Q1/Q2 COMMISSIONS</span>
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

              {/* Card 4: Spencer Gabor Styled Statement Card */}
              <div className="fanned-card fanned-card-4">
                <div className="fanned-card-inner fanned-stat-card">
                  <div className="stat-card-badge">BENCHMARK</div>
                  <div className="stat-card-number">0.4s</div>
                  <div className="stat-card-label">AVERAGE TTI</div>
                  <div className="stat-card-sub">ZERO TEMPLATE BLOAT</div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="hero-ghost-title">WEB STUDIO & DIGITAL EXPERIENCES</h2>
        </div>
      </section>

      {/* Interactive Infinite Running Marquee Ribbon */}
      <section className="marquee-ribbon-wrapper" aria-label="Capabilities ticker">
        <div className="marquee-track">
          <div className="marquee-content">
            {marqueeItems.map((item, idx) => (
              <span key={`a-${idx}`} className="marquee-item">
                {item} <span className="marquee-star">✦</span>
              </span>
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {marqueeItems.map((item, idx) => (
              <span key={`b-${idx}`} className="marquee-item">
                {item} <span className="marquee-star">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work: 2 Flagship Projects (Dil's Cafe & Indonesia Bolehh) */}
      <section id="work" className="featured-section">
        <div className="container">
          <div className="section-header-sg">
            <h2>FEATURED WORK</h2>
            <p>Flagship digital platforms crafted for modern culinary & collective brands</p>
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
                  <span>Launch Live Site</span>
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

      {/* Editorial Engineering Benchmarks (Spencer Gabor Minimalist Style) */}
      <section id="proof" className="proof-section">
        <div className="container">
          <div className="section-header-sg" style={{ marginBottom: '2.5rem' }}>
            <h2>ENGINEERING BENCHMARKS</h2>
            <p>Direct architectural performance metrics against legacy web builders</p>
          </div>

          {/* 4 Stark Editorial Benchmark Cards */}
          <div className="benchmark-stat-grid">
            <div className="benchmark-stat-card">
              <div className="benchmark-number">100</div>
              <div className="benchmark-label">LIGHTHOUSE AUDIT</div>
              <p className="benchmark-detail">Flawless 100/100 score on Core Web Vitals, Accessibility & SEO.</p>
            </div>

            <div className="benchmark-stat-card">
              <div className="benchmark-number">&lt;0.4s</div>
              <div className="benchmark-label">FIRST CONTENTFUL PAINT</div>
              <p className="benchmark-detail">Global edge CDN deployment delivering sub-second paints worldwide.</p>
            </div>

            <div className="benchmark-stat-card">
              <div className="benchmark-number">64KB</div>
              <div className="benchmark-label">TOTAL ASSET PAYLOAD</div>
              <p className="benchmark-detail">Handcrafted React 19 architecture with zero unused theme scripts.</p>
            </div>

            <div className="benchmark-stat-card">
              <div className="benchmark-number">0.00</div>
              <div className="benchmark-label">CUMULATIVE LAYOUT SHIFT</div>
              <p className="benchmark-detail">Engineered zero visual jumps or CLS jitter on mobile screens.</p>
            </div>
          </div>

          {/* Minimalist Brutalist Architectural Comparison Matrix */}
          <div className="benchmark-matrix-card">
            <div className="matrix-table-wrapper">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th style={{ width: '32%' }}>ARCHITECTURAL SPECIFICATION</th>
                    <th style={{ width: '34%' }}>LEGACY CMS / WP BUILDERS</th>
                    <th style={{ width: '34%' }} className="matrix-highlight-col">
                      <span className="matrix-brand-tag">ALDHODEV ARCHITECTURE</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="matrix-spec-name">Core Web Vitals & Load Speed</td>
                    <td className="matrix-legacy-cell">3.8s – 5.5s (Heavy TTI penalty)</td>
                    <td className="matrix-aldho-cell">&lt; 400ms (Instantaneous paint)</td>
                  </tr>
                  <tr>
                    <td className="matrix-spec-name">JavaScript & Asset Weight</td>
                    <td className="matrix-legacy-cell">2.8 MB+ (Unused plugins & CSS bloat)</td>
                    <td className="matrix-aldho-cell">64 KB (Handcrafted lean bundle)</td>
                  </tr>
                  <tr>
                    <td className="matrix-spec-name">Edge Network Infrastructure</td>
                    <td className="matrix-legacy-cell">Single shared web host server</td>
                    <td className="matrix-aldho-cell">Distributed Cloudflare edge CDN</td>
                  </tr>
                  <tr>
                    <td className="matrix-spec-name">Vulnerability & Maintenance</td>
                    <td className="matrix-legacy-cell">Constant plugin vulnerabilities & patches</td>
                    <td className="matrix-aldho-cell">Zero database attack surface</td>
                  </tr>
                  <tr>
                    <td className="matrix-spec-name">Commercial Lead Conversion</td>
                    <td className="matrix-legacy-cell">High bounce rate from initial lag</td>
                    <td className="matrix-aldho-cell">High-converting quote dispatch flow</td>
                  </tr>
                </tbody>
              </table>
            </div>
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

      {/* More Work / Specs (Polished Browser-Framed Thumbnails) */}
      <section className="more-work-section">
        <div className="container">
          <div className="section-header-sg">
            <h2>MORE WORK & SPECS</h2>
            <p>High-conversion commercial & trade web architectures</p>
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

      {/* Giant Spencer Gabor Contact Section with Interactive Scope Builder */}
      <footer id="contact" className="contact-section-sg">
        <div className="container">
          <h2 className="contact-giant-title">CONTACT</h2>

          {/* Interactive Project Inquiry Builder */}
          <div className="scope-builder-box">
            <div className="scope-header">
              <span className="scope-tag">QUICK PROJECT ESTIMATOR</span>
              <h3>Have a Project in Mind? Select Your Requirements:</h3>
            </div>

            {/* Service Selection */}
            <div className="scope-group">
              <div className="scope-label">Service Type:</div>
              <div className="scope-options">
                {[
                  "Custom Web Application",
                  "High-Converting Landing Page",
                  "Performance & SEO Overhaul",
                  "Interactive Prototype / MVP"
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedService(s)}
                    className={`scope-pill-btn ${selectedService === s ? 'active' : ''}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline Selection */}
            <div className="scope-group">
              <div className="scope-label">Preferred Timeline:</div>
              <div className="scope-options">
                {[
                  "1–2 Weeks (Sprint)",
                  "2–3 Weeks",
                  "1 Month+",
                  "Flexible"
                ].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTimeline(t)}
                    className={`scope-pill-btn ${selectedTimeline === t ? 'active' : ''}`}
                  >
                    {t}
                  </button>
                ))}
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
                  href={inquiryMailto} 
                  className="btn-pill btn-pill-primary"
                >
                  Send Inquiry ➔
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
