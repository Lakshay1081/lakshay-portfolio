
import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation
} from 'react-router-dom';
import './styles.css';

import vidhinaad from './assets/vidhinaad.png';
import crimenet from './assets/crimenet-ai.png';
import trakTwin from './assets/trak-twin.png';
import artPortfolio from './assets/art-portfolio.png';
import aboutCharacter from './assets/about-character.png';
import artEye from './assets/art-portfolio/eye.jpeg';
import artDemon from './assets/art-portfolio/demon-slayer.jpeg';
import artPainting from './assets/art-portfolio/painting.jpeg';
import artDragon from './assets/art-portfolio/dragon.jpeg';
import artEiffel from './assets/art-portfolio/eiffel-tower.jpeg';
import artHanuman from './assets/art-portfolio/hanuman.jpeg';
import artLuffy from './assets/art-portfolio/luffy.jpeg';
import artOldMan from './assets/art-portfolio/old-man.jpeg';
import artVirat from './assets/art-portfolio/virat.jpeg';
import artWalter from './assets/art-portfolio/walter-white.jpeg';
import artCharacter from './assets/art-portfolio/artist-character.png';

import vidhinaadHomeDesktopShot from './assets/case-study-screenshots/vidhinaad-home-desktop.png';
import vidhinaadHomeFullpageShot from './assets/case-study-screenshots/vidhinaad-home-fullpage.png';
import vidhinaadServicesShot from './assets/case-study-screenshots/vidhinaad-services.png';
import vidhinaadPartnersShot from './assets/case-study-screenshots/vidhinaad-partners.png';
import vidhinaadContactShot from './assets/case-study-screenshots/vidhinaad-contact.png';
import vidhinaadMobileShot from './assets/case-study-screenshots/vidhinaad-mobile.jpeg';
import crimenetCommandCenterShot from './assets/case-study-screenshots/crimenet-command-center.png';
import crimenetNetworkAnalysisShot from './assets/case-study-screenshots/crimenet-network-analysis.png';
import crimenetMapTimelineShot from './assets/case-study-screenshots/crimenet-map-timeline.png';
import crimenetLeadValidationShot from './assets/case-study-screenshots/crimenet-lead-validation.png';
import crimenetInvestigationReplayShot from './assets/case-study-screenshots/crimenet-investigation-replay.png';
import trakTwinHomepageShot from './assets/case-study-screenshots/trak-twin-homepage.png';
import trakTwinOnboardingShot from './assets/case-study-screenshots/trak-twin-onboarding.png';
import trakTwinMatchResultsShot from './assets/case-study-screenshots/trak-twin-match-results.png';
import trakTwinMatchProfileShot from './assets/case-study-screenshots/trak-twin-match-profile.png';
import trakTwinSafetyShot from './assets/case-study-screenshots/trak-twin-safety.png';
import artPortfolioHeroShot from './assets/case-study-screenshots/art-portfolio-hero.png';
import artPortfolioCollectionShot from './assets/case-study-screenshots/art-portfolio-collection.png';
import artPortfolioViewerShot from './assets/case-study-screenshots/art-portfolio-viewer.png';
import artPortfolioAboutShot from './assets/case-study-screenshots/art-portfolio-about.png';
import artPortfolioFinalShot from './assets/case-study-screenshots/art-portfolio-final.png';

const resumePdf = '/resume/Lakshay-Pareek-UIUX-Resume.pdf';

const projects = {
  vidhinaad: {
    slug: 'vidhinaad',
    number: '01',
    title: 'VIDHINAAD',
    kicker: 'LEGAL PRACTICE',
    subtitle: 'Legal practice website',
    role: 'UI/UX Design · Frontend Development',
    summary:
      'A structured digital presence for a legal practice, designed to make expertise easier to understand and the path to an enquiry easier to find.',
    image: vidhinaad,
    live: 'https://vidhinaad.com/',
    problem:
      'VIDHINAAD needed a professional digital presence that communicated the firm’s identity, legal expertise and services clearly, while giving prospective clients a simple path to enquire.',
    users:
      'Individuals seeking legal assistance, prospective clients evaluating expertise, and visitors looking for information about the firm, its team and practice areas.',
    responsibility:
      'I handled both the user-facing design and frontend implementation: information architecture, navigation, hierarchy, visual system, service presentation, contact experience and responsive implementation.',
    workflow: [
      'Discover the firm',
      'Understand expertise',
      'Explore services',
      'Build confidence',
      'Make an enquiry'
    ],
    decisions: [
      ['Restrained visual identity', 'Deep navy, muted gold and warm ivory create a professional tone without unnecessary decoration.'],
      ['Clear information hierarchy', 'Services and firm information are split into scannable sections so visitors can understand the offering without processing everything at once.'],
      ['Straightforward enquiry journey', 'The contact experience makes the next step obvious rather than forcing visitors to figure out how to approach the firm.'],
      ['Responsive implementation', 'The layouts, navigation and contact experience adapt to smaller screens.']
    ],
    tone: 'navy'
  },
  crimenet: {
    slug: 'crimenet',
    number: '02',
    title: 'CRIMENET AI',
    kicker: 'INTELLIGENCE PLATFORM',
    subtitle: 'Criminal network intelligence platform',
    role: 'UI/UX Design',
    summary:
      'An investigator-facing workspace that turns fragmented case data into connected, reviewable context across relationships, locations, timelines and evidence.',
    image: crimenet,
    live: 'https://crimenet-ai-snowy.vercel.app/',
    problem:
      'Crime-related intelligence can be fragmented across case records, communications, financial transactions, vehicles, locations and other sources. The UX challenge was to help investigators make sense of this interconnected information without creating an overwhelming data dashboard.',
    users:
      'Authorized crime investigators and investigative analysts who need to understand connections, evidence, timelines and potential leads while retaining human review.',
    responsibility:
      'I was responsible for the investigator-facing UX: information architecture, command center, network exploration, geo-temporal views, lead validation, investigation replay, reports and integrity-related experiences.',
    workflow: [
      'Case / entity',
      'Network + map + timeline',
      'Pattern detection',
      'Investigative lead',
      'Evidence validation',
      'Human decision'
    ],
    decisions: [
      ['Unify investigation context', 'Cases, entities, network, GIS, timeline, leads and reports are arranged as one connected workspace.'],
      ['Graph + map + timeline', 'Each view answers a different question: who is connected, where did it happen and when did it happen.'],
      ['Explain leads, don’t just score them', 'Lead cards surface supporting evidence, contradictions, missing evidence and confidence context.'],
      ['Keep humans in the loop', 'The interface frames AI output as investigative support for human review rather than as a final conclusion.']
    ],
    tone: 'blue'
  },
  trakTwin: {
    slug: 'trak-twin',
    number: '03',
    title: 'TRAK TWIN',
    kicker: 'TRAVEL PRODUCT',
    subtitle: 'Travel companion platform',
    role: 'UI/UX Design',
    summary:
      'A product experience that helps solo travellers move from destination discovery to compatibility, trust, shared planning and safer travel.',
    image: trakTwin,
    live: 'https://trak-twin.vercel.app/',
    problem:
      'Solo travel offers freedom but can create uncertainty around finding the right companion, building trust, coordinating plans and staying safe. Trak Twin brings these needs into one continuous journey.',
    users:
      'Solo travellers who want to travel independently while remaining open to finding a compatible companion. Their needs span discovery, compatibility, trust, planning, safety and reflection.',
    responsibility:
      'I handled the product experience and interface across onboarding, matching, profiles, messaging, shared trips, safety and post-trip feedback.',
    workflow: [
      'Discover',
      'Personalise',
      'Match',
      'Connect',
      'Plan together',
      'Travel safely',
      'Reflect'
    ],
    decisions: [
      ['Explain compatibility', 'A percentage alone is vague, so the match experience exposes reasons such as shared destination, travel style and language fit.'],
      ['Progressive onboarding', 'Profile creation is divided into three stages instead of one long form.'],
      ['Safety as a persistent layer', 'SOS, emergency contacts and location sharing belong inside the travel experience, not only on a support page.'],
      ['Trust before commitment', 'The journey intentionally moves from match to profile to conversation to shared planning before travel.']
    ],
    tone: 'cyan'
  }
};


const artistPortfolio = {
  slug: 'artist-portfolio',
  number: '04',
  title: 'ART PORTFOLIO',
  kicker: 'CREATIVE PORTFOLIO',
  subtitle: 'Lakshay Pareek — Artist Portfolio',
  role: 'UI/UX Design',
  summary: 'An interactive artist portfolio designed to present artwork in a more engaging and visually expressive way while communicating the artist’s identity and creative process.',
  image: artPortfolio,
  live: 'https://lakshay-art-portfolio.vercel.app/',
  tone: 'cyan'
};

const projectList = [...Object.values(projects), artistPortfolio];

function useReveal() {
  const location = useLocation();

  React.useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      // Reveal long case-study sections as soon as they enter the viewport.
      // A high intersection threshold can never be reached by very tall sections.
      { threshold: 0.01, rootMargin: '0px 0px -4% 0px' }
    );

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [location.pathname]);
}

function CaseStudyImage({ src, alt, mode = 'standard', className = '', loading = 'lazy', showHint = true }) {
  const scrollable = mode === 'scroll' || mode === 'portrait-scroll';
  const portrait = mode === 'portrait-scroll';
  const classes = ['case-study-evidence', className, scrollable ? 'is-scrollable' : '', portrait ? 'is-portrait' : ''].filter(Boolean).join(' ');

  return (
    <figure className={classes}>
      <div
        className="case-study-evidence-viewport"
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'region' : undefined}
        aria-label={scrollable ? `${alt}. Scroll inside this frame to inspect the full screenshot.` : undefined}
      >
        <img className="case-study-evidence-image" src={src} alt={alt} loading={loading} decoding="async" />
      </div>
      {scrollable && showHint && <figcaption className="case-study-evidence-hint">Scroll inside to explore the full screenshot</figcaption>}
    </figure>
  );
}

function useScrollProgress() {
  React.useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
}

function PointerCard({ children, className = '' }) {
  const ref = React.useRef(null);

  const handleMove = event => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 4}deg`);
    el.style.setProperty('--ry', `${(x - 0.5) * 5}deg`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  return (
    <div
      ref={ref}
      className={`pointer-card ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}

function Layout({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuRef = React.useRef(null);
  const toggleRef = React.useRef(null);
  const wasMenuOpenRef = React.useRef(false);
  useScrollProgress();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMenuOpen(false);
  }, [location.pathname]);

  // Links to homepage sections are also available from inner routes.
  // Wait until the destination route has rendered before scrolling to its anchor.
  React.useEffect(() => {
    if (!location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      const targetId = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(targetId);
      if (!target) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  React.useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);

    if (menuOpen) {
      wasMenuOpenRef.current = true;
      const firstLink = menuRef.current?.querySelector('.mobile-menu-link');
      window.requestAnimationFrame(() => firstLink?.focus());
    } else if (wasMenuOpenRef.current) {
      // Restore focus only when the user closes a menu, not on initial page load.
      toggleRef.current?.focus({ preventScroll: true });
      wasMenuOpenRef.current = false;
    }

    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  React.useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = Array.from(
        menuRef.current?.querySelectorAll('a[href], button:not([disabled])') || []
      ).filter(element => element.tabIndex >= 0 && element.getAttribute('aria-hidden') !== 'true');
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navItems = [
    ['/work', 'Work'],
    ['/#playground', 'Playground'],
    ['/about', 'About'],
    ['resume', 'Resume']
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Lakshay Pareek home">
          <span className="brand-mark">LP</span>
          <span>Lakshay Pareek</span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([path, label]) => {
            if (path === 'resume') {
              return (
                <a key={path} href={resumePdf} target="_blank" rel="noopener noreferrer">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              );
            }
            if (path.includes('#')) {
              const active = location.pathname === '/' && location.hash === path.slice(1);
              return <Link key={path} to={path} className={active ? 'active' : ''}>{label}</Link>;
            }
            return <NavLink key={path} to={path} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>;
          })}
        </nav>

        <Link to="/contact" className="header-cta">
          <span>LET’S TALK</span><b aria-hidden="true">↗</b>
        </Link>

        <button
          ref={toggleRef}
          className={`mobile-menu-toggle ${menuOpen ? 'open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(v => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        ref={menuRef}
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-head">
          <span>MENU</span>
          <button type="button" onClick={closeMenu} aria-label="Close menu" tabIndex={menuOpen ? 0 : -1}>×</button>
        </div>
        <nav aria-label="Mobile navigation">
          {navItems.map(([path, label], index) => {
            const indexLabel = String(index + 1).padStart(2, '0');
            if (path === 'resume') {
              return (
                <a key={path} className="mobile-menu-link" href={resumePdf} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
                  <span>{indexLabel}</span><strong>{label}</strong><b aria-hidden="true">↗</b>
                </a>
              );
            }
            if (path.includes('#')) {
              const active = location.pathname === '/' && location.hash === path.slice(1);
              return (
                <Link key={path} to={path} className={`mobile-menu-link ${active ? 'active' : ''}`} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
                  <span>{indexLabel}</span><strong>{label}</strong><b aria-hidden="true">↗</b>
                </Link>
              );
            }
            return (
              <NavLink key={path} to={path} className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`} tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
                <span>{indexLabel}</span><strong>{label}</strong><b aria-hidden="true">↗</b>
              </NavLink>
            );
          })}
          <Link className="mobile-menu-link mobile-menu-contact" to="/contact" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
            <span>05</span><strong>Let’s talk</strong><b aria-hidden="true">↗</b>
          </Link>
        </nav>
        <div className="mobile-menu-foot">
          <span>UI/UX DESIGNER · JAIPUR</span>
          <span>LET’S MAKE IT CLEAR.</span>
        </div>
      </div>

      <button
        className={`mobile-menu-backdrop ${menuOpen ? 'open' : ''}`}
        type="button"
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMenu}
      />

      <main>{children}</main>

      <footer className={`site-footer${location.pathname === '/contact' ? ' contact-site-footer' : ''}`}>
        <div className="footer-main">
          <div className="eyebrow"><span className="dot" /> LET’S WORK TOGETHER</div>
          <h2>
            {location.pathname === '/contact' ? (
              <>Have something <em>worth designing?</em></>
            ) : (
              <>
                Make the next
                <em>interface</em>
                clearer.
              </>
            )}
          </h2>
          <Link className="footer-email" to="/contact">Start a conversation <span>↗</span></Link>
        </div>
        <div className="footer-side">
          <div className="footer-location">JAIPUR · INDIA</div>
          <a href="mailto:lakshaypareek1805@gmail.com">lakshaypareek1805@gmail.com</a>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/lakshaypareek/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/Lakshay1081" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Lakshay Pareek</span>
        </div>
      </footer>
    </>
  );
}

const portfolioModes = [
  {
    id: 'build',
    number: '01',
    title: 'BUILD',
    short: 'See selected projects',
    description: 'Explore selected case studies and see how structure, interaction and visual decisions shaped each product.',
    action: 'EXPLORE THE WORK',
    to: '/#selected-work'
  },
  {
    id: 'feel',
    number: '02',
    title: 'FEEL',
    short: 'Explore interaction experiments',
    description: 'Try the small interface studies and design visualizations that make interaction, feedback and flow tangible.',
    action: 'EXPLORE INTERACTIONS',
    to: '/#playground'
  },
  {
    id: 'think',
    number: '03',
    title: 'THINK',
    short: 'How I solve problems',
    description: 'Move into the case studies to see the problems, decisions and evidence behind the finished interfaces.',
    action: 'READ CASE STUDIES',
    to: '/work'
  }
];

function ModeIllustration({ mode }) {
  if (mode === 'build') {
    return (
      <svg className="mode-illustration-svg mode-illustration-build" viewBox="0 0 180 124" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M27 25 103 8 150 29 75 48Z" opacity=".46" />
          <path d="M27 25v61l48 26V48M75 48l75-19v61l-75 22" opacity=".72" />
          <path d="M38 36 103 21 137 35 73 51Z" />
          <path d="M42 48 67 42M42 57 67 51M42 66 67 60M88 58 127 48M88 68 127 58M88 78 127 68" strokeWidth="2" opacity=".8" />
        </g>
        <path d="M93 80h39v20H93z" fill="#FF8067" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 100h48M17 106h31" stroke="currentColor" strokeWidth="1" opacity=".35" />
      </svg>
    );
  }
  if (mode === 'feel') {
    return (
      <svg className="mode-illustration-svg mode-illustration-feel" viewBox="0 0 180 124" aria-hidden="true" focusable="false">
        <path className="feel-dashed-route" d="M15 92C30 92 30 53 51 53s20 24 39 24 23-36 43-36 22 15 31 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray="4 5" strokeLinecap="round" />
        <circle cx="15" cy="92" r="4" fill="#FF8067" stroke="currentColor" strokeWidth="1.2" />
        <rect x="56" y="66" width="46" height="25" rx="12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="88" cy="78.5" r="7.2" fill="#D6FF35" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="134" cy="41" r="5" fill="#FF8067" stroke="currentColor" strokeWidth="1.4" />
        <path d="M129 64 143 98 150 84 165 82Z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.4" />
        <path d="M21 26h28M21 32h17" stroke="currentColor" opacity=".4" />
      </svg>
    );
  }
  return (
    <svg className="mode-illustration-svg mode-illustration-think" viewBox="0 0 180 124" aria-hidden="true" focusable="false">
      <circle cx="70" cy="47" r="27" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="108" cy="47" r="27" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="89" cy="76" r="27" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M89 28a27 27 0 0 1 8 37 27 27 0 0 1-16 0 27 27 0 0 1 8-37Z" fill="#FF8067" opacity=".88" />
      <path d="M89 28a27 27 0 0 1 8 37M81 65a27 27 0 0 1 8-37" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M38 103h26M116 104h27" stroke="currentColor" strokeWidth="1" opacity=".38" />
      <circle cx="28" cy="22" r="3" fill="#D6FF35" stroke="currentColor" strokeWidth="1" />
      <path d="m136 20 4 7 8-1" fill="none" stroke="#FF8067" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ModePanel() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeMode = portfolioModes[activeIndex];
  const selectMode = index => {
    setActiveIndex(Math.max(0, Math.min(portfolioModes.length - 1, index)));
  };

  return (
    <section className="mode-panel" aria-labelledby="mode-panel-title" data-reveal>
      <div className="mode-panel-heading">
        <div className="mode-panel-heading-title"><span aria-hidden="true">✳</span><h2 id="mode-panel-title">PICK A MODE</h2></div>
        <div className="mode-panel-state"><i aria-hidden="true" /> INTERACTIVE · TRY ONE</div>
      </div>

      <div className="mode-cards" role="group" aria-label="Choose how to explore the portfolio">
        {portfolioModes.map((mode, index) => (
          <button
            className={`mode-card ${activeIndex === index ? 'is-selected' : ''}`}
            type="button"
            key={mode.id}
            aria-pressed={activeIndex === index}
            aria-label={`${mode.title}. ${mode.short}`}
            onClick={() => selectMode(index)}
          >
            <span className="mode-card-top"><span>{mode.number}</span><i aria-hidden="true" /></span>
            <strong className="mode-card-title">{mode.title}</strong>
            <span className="mode-card-copy">{mode.short}</span>
            <span className="mode-illustration"><ModeIllustration mode={mode.id} /></span>
            <span className="mode-card-bottom"><span className="mode-card-label">{mode.id === 'build' ? 'SELECTED WORK' : mode.id === 'feel' ? 'INTERACTIONS' : 'CASE STUDIES'}</span><span className="mode-card-arrow" aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>

      <div className="mode-panel-bottom">
        <div className="mode-detail" id="mode-detail" aria-live="polite" aria-atomic="true">
          <span className="mode-detail-kicker">NOW SELECTED / {activeMode.title}</span>
          <p>{activeMode.description}</p>
          <Link className="mode-action" to={activeMode.to}>{activeMode.action}<span aria-hidden="true">↗</span></Link>
        </div>
        <div className="mode-selector">
          <label htmlFor="mode-range">DRAG TO DISCOVER</label>
          <input
            id="mode-range"
            className="mode-range"
            type="range"
            min="0"
            max="2"
            step="1"
            value={activeIndex}
            style={{ '--range-fill': `${activeIndex * 50}%` }}
            aria-label="Select Build, Feel or Think mode"
            aria-valuetext={activeMode.title}
            aria-controls="mode-detail"
            onChange={event => selectMode(Number(event.currentTarget.value))}
          />
          <div className="mode-range-labels" aria-hidden="true">
            {portfolioModes.map((mode, index) => <span key={mode.id} className={index === activeIndex ? 'is-current' : ''}>{mode.number} {mode.title}</span>)}
          </div>
          <p className="mode-selector-hint">DRAG OR SELECT A MODE</p>
        </div>
      </div>
    </section>
  );
}

function Home() {
  useReveal();

  return (
    <div className="home-page">
      <section className="creative-hero" aria-label="Introduction">
        <div className="hero container creative-hero-layout">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow hero-eyebrow">
              <span className="dot" /> UI/UX DESIGNER
              <span className="eyebrow-line" />
              <span>JAIPUR, INDIA</span>
            </div>

            <h1 className="hero-title">
              <span>I make complex</span>
              <span>things feel</span>
              <span><em>effortless.</em></span>
            </h1>

            <p className="hero-sub">Thoughtful interfaces. Useful interactions. Less friction.</p>

            <div className="hero-actions">
              <Link className="button hero-primary-button magnetic" to="/#selected-work">
                <span>EXPLORE THE WORK</span><b aria-hidden="true">↗</b>
              </Link>
              <Link className="hero-secondary-link" to="/about">MEET THE DESIGNER <span aria-hidden="true">↓</span></Link>
            </div>

            <div className="hero-meta">
              <div>
                <span className="meta-label">CURRENT FOCUS</span>
                <strong>Information architecture · Interaction · UI</strong>
              </div>
              <div>
                <span className="meta-label">ALSO</span>
                <strong>Frontend-aware design</strong>
              </div>
            </div>
          </div>

          <ModePanel />
        </div>
      </section>

      <SelectedWorkExplorer />

      <section className="signal-strip container" data-reveal>
        <div className="signal-intro">
          <span>HOW I APPROACH A SCREEN</span>
          <b>Not more elements. Better relationships.</b>
        </div>
        <div className="signal-items">
          <div className="signal-item">
            <span>01</span>
            <strong>Structure</strong>
            <p>Make information easy to find.</p>
          </div>
          <div className="signal-item">
            <span>02</span>
            <strong>Interaction</strong>
            <p>Make the next action obvious.</p>
          </div>
          <div className="signal-item">
            <span>03</span>
            <strong>Visual clarity</strong>
            <p>Let hierarchy do the talking.</p>
          </div>
        </div>
      </section>

      <DesignLensSection />

      <section className="about-preview container" data-reveal>
        <div className="about-preview-copy">
          <div className="eyebrow"><span className="dot" /> A LITTLE ABOUT ME</div>
          <h2>Designer first.<br /><em>Frontend-aware.</em></h2>
          <p>
            I enjoy working across information architecture, interaction design and visual systems.
            My frontend background helps me think about responsive behaviour, components and how a design actually survives implementation.
          </p>
          <Link className="button button-outline" to="/about">Meet me <span>↗</span></Link>
        </div>

        <HowThinkVisual />
      </section>

      <section className="home-contact container" data-reveal>
        <div className="home-contact-top">
          <div className="eyebrow"><span className="dot" /> NEXT PROJECT?</div>
          <span>LET’S MAKE IT CLEAR.</span>
        </div>
        <Link className="home-contact-link" to="/contact">
          <span>Let’s talk</span><b aria-hidden="true">↗</b>
        </Link>
      </section>
    </div>
  );
}


const uxPlaygroundSteps = [
  { id: 'basics', label: 'Basic details', shortLabel: 'Details' },
  { id: 'optional', label: 'Optional details', shortLabel: 'Optional' },
  { id: 'team', label: 'Team', shortLabel: 'Team' },
  { id: 'review', label: 'Review', shortLabel: 'Review' }
];

const uxWorkspaceNavigation = ['Dashboard', 'Projects', 'Tasks', 'Calendar', 'Team', 'Analytics', 'Settings'];

function DesignLensSection() {
  const initialFormValues = {
    projectName: 'Website Redesign',
    owner: 'Lakshay Pareek',
    dueDate: '2026-10-30',
    priority: 'High',
    details: 'Bring the launch checklist and team handoff into one clear flow.'
  };
  const [hierarchy, setHierarchy] = React.useState(62);
  const [flowEnabled, setFlowEnabled] = React.useState(true);
  const [feedbackEnabled, setFeedbackEnabled] = React.useState(true);
  const [formValues, setFormValues] = React.useState(initialFormValues);
  const [currentStep, setCurrentStep] = React.useState('basics');
  const [formStatus, setFormStatus] = React.useState({ type: 'idle', message: '' });
  const [lastChanged, setLastChanged] = React.useState('flow');
  const [searchQuery, setSearchQuery] = React.useState('');

  const visibleSteps = flowEnabled ? uxPlaygroundSteps.filter(step => step.id !== 'optional') : uxPlaygroundSteps;
  const currentStepIndex = Math.max(0, visibleSteps.findIndex(step => step.id === currentStep));
  const currentStepInfo = visibleSteps[currentStepIndex] || visibleSteps[0];
  const hierarchyBand = hierarchy < 34 ? 'low' : hierarchy > 70 ? 'high' : 'balanced';
  const hierarchyLabel = hierarchyBand === 'low' ? 'LOW' : hierarchyBand === 'high' ? 'HIGH' : 'BALANCED';
  const lastChangedLabel = lastChanged.toUpperCase();
  const workspaceItems = uxWorkspaceNavigation.filter(item => item.toLowerCase().includes(searchQuery.trim().toLowerCase()));
  const nextStepInfo = visibleSteps[currentStepIndex + 1];
  const previousStepInfo = visibleSteps[currentStepIndex - 1];
  const workspaceStyle = {
    '--uxp-title-size': `${20 + hierarchy * 0.06}px`,
    '--uxp-title-weight': hierarchy > 70 ? 760 : hierarchy < 34 ? 570 : 650,
    '--uxp-primary-opacity': `${0.78 + hierarchy * 0.0022}`,
    '--uxp-primary-scale': `${0.97 + hierarchy * 0.0003}`,
    '--uxp-hierarchy-value': hierarchy / 100
  };

  const updateField = (field, value) => {
    setFormValues(previous => ({ ...previous, [field]: value }));
    if (formStatus.type !== 'idle') setFormStatus({ type: 'idle', message: '' });
  };

  const chooseStep = id => {
    if (!visibleSteps.some(step => step.id === id)) return;
    setCurrentStep(id);
    setFormStatus({ type: 'idle', message: '' });
  };

  const handleFlowChange = nextValue => {
    setFlowEnabled(nextValue);
    if (nextValue && currentStep === 'optional') setCurrentStep('basics');
    setLastChanged('flow');
    setFormStatus({ type: 'idle', message: '' });
  };

  const handleFeedbackChange = nextValue => {
    setFeedbackEnabled(nextValue);
    setLastChanged('feedback');
    setFormStatus({ type: 'idle', message: '' });
  };

  const continueFlow = () => {
    if (currentStep === 'basics' && !formValues.projectName.trim()) {
      setFormStatus({ type: 'error', message: 'Add a project name before continuing.' });
      return;
    }
    if (currentStep === 'team' && !formValues.owner.trim()) {
      setFormStatus({ type: 'error', message: 'Add an owner before continuing.' });
      return;
    }
    if (nextStepInfo) {
      setCurrentStep(nextStepInfo.id);
      setFormStatus({ type: 'idle', message: '' });
    }
  };

  const submitDemo = event => {
    event.preventDefault();
    if (!formValues.projectName.trim()) {
      setCurrentStep('basics');
      setFormStatus({ type: 'error', message: 'Add a project name before completing the demo.' });
      return;
    }
    if (!formValues.owner.trim()) {
      setCurrentStep('team');
      setFormStatus({ type: 'error', message: 'Add an owner before completing the demo.' });
      return;
    }
    setFormStatus({ type: 'success', message: 'Demo complete — your interface responds to the updated design settings.' });
  };

  const resetExperiment = () => {
    setHierarchy(62);
    setFlowEnabled(true);
    setFeedbackEnabled(true);
    setFormValues({ ...initialFormValues });
    setCurrentStep('basics');
    setFormStatus({ type: 'idle', message: '' });
    setLastChanged('flow');
    setSearchQuery('');
  };

  const statusMessage = lastChanged === 'hierarchy'
    ? `Emphasis is ${hierarchyLabel.toLowerCase()}. The title and primary action respond to the hierarchy setting.`
    : lastChanged === 'feedback'
      ? (feedbackEnabled ? 'Clear guidance is on. Helpful status appears close to the relevant action.' : 'Contextual guidance is off. Required-field errors remain available.')
      : (flowEnabled ? 'Fewer steps. A clearer next step.' : 'Optional details have their own step. Existing entries are preserved.');

  return (
    <section className="uxp-playground" id="playground" aria-labelledby="uxp-heading" style={{ scrollMarginTop: 'calc(var(--header-h) + 16px)' }}>
      <div className="container uxp-container">
        <div className="uxp-topline">
          <span className="uxp-top-square" aria-hidden="true" />
          <span className="uxp-top-label">DESIGN LENS / THE UX PLAYGROUND</span>
          <span className="uxp-top-rule" aria-hidden="true" />
          <span className="uxp-top-instruction">TOUCH THE CONTROLS</span>
          <span className="uxp-coral-slashes" aria-hidden="true">///</span>
        </div>

        <div className="uxp-intro">
          <div className="uxp-heading-wrap">
            <h2 id="uxp-heading">Good UX isn’t magic.<br />It’s a few <em>better decisions.</em></h2>
            <span className="uxp-impact-marks" aria-hidden="true"><i /><i /><i /></span>
          </div>
          <aside className="uxp-intro-copy">
            <p>Try a few design moves and see how a familiar interface becomes easier to use.</p>
            <span className="uxp-copy-dash" aria-hidden="true" />
            <strong>HIERARCHY · FLOW · FEEDBACK</strong>
          </aside>
        </div>

        <div className="uxp-deck" aria-label="Interactive interface tuning experiment">
          <div className="uxp-deck-topbar">
            <div className="uxp-deck-brand"><span className="uxp-bars-mark" aria-hidden="true"><i /><i /><i /><i /></span><strong>INTERFACE TUNING DECK</strong></div>
            <span className="uxp-topbar-divider" aria-hidden="true" />
            <span className="uxp-deck-instruction">ADJUST THE CONTROLS TO SEE THE INTERFACE CHANGE</span>
            <span className="uxp-topbar-dots" aria-hidden="true">•••</span>
          </div>

          <div className="uxp-deck-main">
            <div className="uxp-controls" aria-label="Design controls">
              <section className="uxp-control-card uxp-control-hierarchy">
                <div className="uxp-control-head">
                  <span className="uxp-control-dot" aria-hidden="true" />
                  <div><h3>HIERARCHY</h3><p id="uxp-hierarchy-help">Make important elements stand out.</p></div>
                  <span className="uxp-control-value uxp-value-blue">{hierarchyLabel}</span>
                </div>
                <div className="uxp-hierarchy-dial-row">
                  <div className="uxp-dial" aria-hidden="true" style={{ '--uxp-dial-fill': `${hierarchy * 2.7}deg`, '--uxp-dial-angle': `${-135 + hierarchy * 2.7}deg` }}>
                    <div className="uxp-dial-knob"><span /></div>
                    <i className="uxp-dial-pointer" />
                  </div>
                  <output className="uxp-dial-output" htmlFor="uxp-hierarchy-range">{hierarchy}<small>/ 100</small></output>
                </div>
                <div className="uxp-range-labels"><span>LOW</span><span>HIGH</span></div>
                <label className="uxp-visually-hidden" htmlFor="uxp-hierarchy-range">Hierarchy emphasis from low to high</label>
                <input id="uxp-hierarchy-range" className="uxp-range uxp-range-blue" style={{ '--range-fill': `${hierarchy}%` }} type="range" min="0" max="100" step="1" value={hierarchy} aria-describedby="uxp-hierarchy-help" onChange={event => { setHierarchy(Number(event.target.value)); setLastChanged('hierarchy'); setFormStatus({ type: 'idle', message: '' }); }} />
              </section>

              <section className="uxp-control-card uxp-control-flow">
                <div className="uxp-control-head">
                  <span className="uxp-control-dot" aria-hidden="true" />
                  <div><h3>FLOW</h3><p id="uxp-flow-help">Reduce steps and unnecessary choices.</p></div>
                  <button className={`uxp-switch uxp-switch-lime ${flowEnabled ? 'is-on' : ''}`} type="button" role="switch" aria-checked={flowEnabled} aria-describedby="uxp-flow-help" onClick={() => handleFlowChange(!flowEnabled)}><span className="uxp-switch-knob" /><span>{flowEnabled ? 'ON' : 'OFF'}</span></button>
                </div>
                <div className="uxp-control-bottomline"><span className="uxp-mini-line" aria-hidden="true" /><span>{flowEnabled ? '3 connected steps' : '4 steps · optional details'}</span></div>
              </section>

              <section className="uxp-control-card uxp-control-feedback">
                <div className="uxp-control-head">
                  <span className="uxp-control-dot" aria-hidden="true" />
                  <div><h3>FEEDBACK</h3><p id="uxp-feedback-help">Provide clear responses and guidance.</p></div>
                  <button className={`uxp-switch uxp-switch-coral ${feedbackEnabled ? 'is-on' : ''}`} type="button" role="switch" aria-checked={feedbackEnabled} aria-describedby="uxp-feedback-help" onClick={() => handleFeedbackChange(!feedbackEnabled)}><span className="uxp-switch-knob" /><span>{feedbackEnabled ? 'ON' : 'OFF'}</span></button>
                </div>
                <div className="uxp-control-bottomline"><span className="uxp-mini-line" aria-hidden="true" /><span>{feedbackEnabled ? 'Inline hints + status' : 'Minimal guidance'}</span></div>
              </section>
            </div>

            <div className={`uxp-interface-preview uxp-hierarchy-${hierarchyBand}`} style={workspaceStyle} data-hierarchy={hierarchyBand}>
              <div className="uxp-window-chrome">
                <div className="uxp-window-dots" aria-hidden="true"><i /><i /><i /></div>
                <span>PROJECTHUB / CREATE WORKSPACE</span>
                <span className="uxp-window-overflow" aria-hidden="true">•••</span>
              </div>
              <div className="uxp-app-header">
                <div className="uxp-app-brand"><span className="uxp-app-logo" aria-hidden="true">✦</span><strong>ProjectHub</strong></div>
                <label className="uxp-search"><span aria-hidden="true">⌕</span><input type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} aria-label="Search workspace navigation" placeholder="Search anything…" /></label>
                <div className="uxp-profile"><span className="uxp-profile-avatar">LP</span><span>Lakshay Pareek</span><b aria-hidden="true">⌄</b></div>
              </div>

              <div className="uxp-app-shell">
                <aside className="uxp-app-sidebar" aria-label="ProjectHub navigation">
                  {workspaceItems.length ? workspaceItems.map((item, index) => (
                    <span key={item} className={`uxp-app-nav-item ${item === 'Projects' ? 'is-current' : ''}`}><i aria-hidden="true">{['⌂', '▱', '☑', '▦', '♧', '▥', '⚙'][uxWorkspaceNavigation.indexOf(item)]}</i>{item}</span>
                  )) : <span className="uxp-no-results">No matching areas.</span>}
                </aside>

                <div className="uxp-app-main">
                  <div className="uxp-app-title-row">
                    <div><span className="uxp-app-kicker">NEW WORKSPACE / DEMO</span><h3>Create a new project</h3><p>Set the essentials and get started in a few clear steps.</p></div>
                    <span className="uxp-step-count">STEP {currentStepIndex + 1} / {visibleSteps.length}</span>
                  </div>

                  <div className={`uxp-progress-steps ${flowEnabled ? 'is-concise' : 'is-expanded'}`} aria-label="Project creation progress">
                    {visibleSteps.map((step, index) => {
                      const isCurrent = currentStep === step.id;
                      const isComplete = index < currentStepIndex;
                      return <button key={step.id} className={`uxp-progress-step ${isCurrent ? 'is-current' : ''} ${isComplete ? 'is-complete' : ''}`} type="button" aria-current={isCurrent ? 'step' : undefined} onClick={() => chooseStep(step.id)}>
                        <span>{isComplete ? '✓' : index + 1}</span><small>{step.label}</small>
                      </button>;
                    })}
                  </div>

                  <form className={`uxp-project-form ${feedbackEnabled ? 'has-feedback' : 'minimal-feedback'}`} onSubmit={submitDemo} noValidate>
                    {currentStep === 'basics' && <div className="uxp-form-step">
                      <div className="uxp-step-heading"><span>01 / BASICS</span><strong>Start with the essentials.</strong></div>
                      <div className="uxp-fields-grid">
                        <label className="uxp-field uxp-field-wide"><span>Project name <b>*</b></span><input value={formValues.projectName} onChange={event => updateField('projectName', event.target.value)} aria-invalid={formStatus.type === 'error' && !formValues.projectName.trim()} placeholder="e.g. Website Redesign" /><small>{feedbackEnabled ? 'Use a clear name your team can recognize.' : 'Required field'}</small></label>
                        {flowEnabled && <label className="uxp-field"><span>Due date</span><input type="date" value={formValues.dueDate} onChange={event => updateField('dueDate', event.target.value)} /><small>{feedbackEnabled ? 'You can adjust this later.' : 'Optional'}</small></label>}
                      </div>
                    </div>}

                    {currentStep === 'optional' && <div className="uxp-form-step">
                      <div className="uxp-step-heading"><span>02 / OPTIONAL DETAILS</span><strong>Add context only if it helps.</strong></div>
                      <div className="uxp-fields-grid"><label className="uxp-field uxp-field-wide"><span>Project context</span><textarea rows="3" value={formValues.details} onChange={event => updateField('details', event.target.value)} placeholder="What should the team know?" /><small>{feedbackEnabled ? 'Keep the note useful and brief.' : 'Optional field'}</small></label><label className="uxp-field"><span>Due date</span><input type="date" value={formValues.dueDate} onChange={event => updateField('dueDate', event.target.value)} /><small>{feedbackEnabled ? 'A target date can change later.' : 'Optional'}</small></label></div>
                    </div>}

                    {currentStep === 'team' && <div className="uxp-form-step">
                      <div className="uxp-step-heading"><span>{flowEnabled ? '02' : '03'} / TEAM</span><strong>Make ownership clear.</strong></div>
                      <div className="uxp-fields-grid"><label className="uxp-field"><span>Owner <b>*</b></span><input value={formValues.owner} onChange={event => updateField('owner', event.target.value)} aria-invalid={formStatus.type === 'error' && !formValues.owner.trim()} placeholder="Project owner" /><small>{feedbackEnabled ? 'One clear owner helps the work move.' : 'Required field'}</small></label><label className="uxp-field"><span>Priority</span><select value={formValues.priority} onChange={event => updateField('priority', event.target.value)}><option>High</option><option>Medium</option><option>Low</option></select><small>{feedbackEnabled ? 'Set priority according to context.' : 'Choose a level'}</small></label></div>
                    </div>}

                    {currentStep === 'review' && <div className="uxp-form-step uxp-review-step">
                      <div className="uxp-step-heading"><span>{flowEnabled ? '03' : '04'} / REVIEW</span><strong>Review before completing the demo.</strong></div>
                      <dl className="uxp-review-list"><div><dt>Project</dt><dd>{formValues.projectName || 'Not provided'}</dd></div><div><dt>Owner</dt><dd>{formValues.owner || 'Not provided'}</dd></div><div><dt>Due date</dt><dd>{formValues.dueDate || 'Not set'}</dd></div><div><dt>Priority</dt><dd>{formValues.priority}</dd></div>{!flowEnabled && <div className="uxp-review-context"><dt>Context</dt><dd>{formValues.details || 'No additional context'}</dd></div>}</dl>
                      {feedbackEnabled && <p className="uxp-review-hint">You can return to any earlier step to adjust the details.</p>}
                    </div>}

                    {formStatus.message && <div className={`uxp-form-status is-${formStatus.type}`} role={formStatus.type === 'error' ? 'alert' : 'status'} aria-live={formStatus.type === 'error' ? 'assertive' : 'polite'}><span aria-hidden="true">{formStatus.type === 'error' ? '!' : '✓'}</span><p>{formStatus.message}</p></div>}
                    {!formStatus.message && feedbackEnabled && <div className="uxp-form-status is-guidance" role="status"><span aria-hidden="true">✓</span><p>{currentStep === 'review' ? 'Details are ready for this local demonstration.' : 'Looks good — you can change these details later.'}</p></div>}

                    <div className="uxp-form-actions">
                      {previousStepInfo && <button type="button" className="uxp-secondary-action" onClick={() => chooseStep(previousStepInfo.id)}>← Back</button>}
                      <span className="uxp-form-action-spacer" />
                      {currentStep === 'review'
                        ? <button type="submit" className="uxp-primary-action">Complete demo <span aria-hidden="true">→</span></button>
                        : <button type="button" className="uxp-primary-action" onClick={continueFlow}>Continue <span aria-hidden="true">→</span></button>}
                    </div>
                  </form>
                </div>
              </div>
              <div className="uxp-preview-disclaimer">ILLUSTRATIVE INTERFACE · NO DATA IS SENT OR SAVED</div>
            </div>
          </div>

          <div className="uxp-deck-statusbar">
            <div className="uxp-current-experiment"><span className="uxp-grid-icon" aria-hidden="true">⠿</span><div><small>CURRENT EXPERIMENT</small><strong>{lastChangedLabel}</strong></div></div>
            <div className="uxp-status-indicators" aria-label="Current experiment settings"><span className={lastChanged === 'hierarchy' ? 'is-active' : ''} title={`Hierarchy: ${hierarchyLabel}`}><i />HIERARCHY <b>{hierarchyLabel}</b></span><span className={flowEnabled ? 'is-on' : ''} title={`Flow: ${flowEnabled ? 'on' : 'off'}`}><i />FLOW <b>{flowEnabled ? 'ON' : 'OFF'}</b></span><span className={feedbackEnabled ? 'is-on' : ''} title={`Feedback: ${feedbackEnabled ? 'on' : 'off'}`}><i />FEEDBACK <b>{feedbackEnabled ? 'ON' : 'OFF'}</b></span></div>
            <p className="uxp-status-message" aria-live="polite">{statusMessage}</p>
            <button type="button" className="uxp-reset-button" onClick={resetExperiment}><span aria-hidden="true">↻</span> RESET EXPERIMENT</button>
            <Link className="uxp-approach-cta" to="/about">EXPLORE MY DESIGN APPROACH <span aria-hidden="true">↗</span></Link>
          </div>
        </div>

        <div className="uxp-footer-line"><span className="uxp-footer-pip" aria-hidden="true" /><strong>LESS FRICTION. BETTER DECISIONS.</strong><span className="uxp-footer-rule" aria-hidden="true" /><span className="uxp-footer-meta">01 <i /> 03</span></div>
      </div>
    </section>
  );
}

const selectedWorkScreens = {
  vidhinaad: {
    src: vidhinaadHomeDesktopShot,
    alt: 'VIDHINAAD legal practice website homepage, showing the navigation, legal positioning and consultation actions.'
  },
  crimenet: {
    src: crimenetCommandCenterShot,
    alt: 'CRIMENET AI command center interface for an investigation workspace.'
  },
  'trak-twin': {
    src: trakTwinHomepageShot,
    alt: 'TRAK TWIN travel companion homepage with destination discovery and companion matching context.'
  },
  'artist-portfolio': {
    src: artPortfolioHeroShot,
    alt: 'Artist portfolio landing page introducing the artist and selected artwork.'
  }
};

function SelectedWorkExplorer() {
  const [selectedSlug, setSelectedSlug] = React.useState('vidhinaad');
  const selectedIndex = Math.max(0, projectList.findIndex(project => project.slug === selectedSlug));
  const project = projectList[selectedIndex] || projectList[0];
  const screen = selectedWorkScreens[project.slug];
  const roles = (project.role || '').split('·').map(role => role.trim()).filter(Boolean);
  const hasLiveUrl = typeof project.live === 'string' && /^https?:\/\//i.test(project.live);

  const selectProject = slug => setSelectedSlug(slug);
  const moveProject = direction => {
    const nextIndex = (selectedIndex + direction + projectList.length) % projectList.length;
    setSelectedSlug(projectList[nextIndex].slug);
  };

  return (
    <section className="work-featured container sw-explorer" id="selected-work" aria-labelledby="selected-work-heading">
      <div className="sw-topline" data-reveal>
        <span className="sw-square" aria-hidden="true" />
        <span className="sw-topline-label">SELECTED WORK / PROJECT EXPLORER</span>
        <span className="sw-topline-rule" aria-hidden="true" />
        <span className="sw-topline-count">04 PROJECTS · SELECT TO EXPLORE</span>
        <span className="sw-coral-mark" aria-hidden="true">///</span>
      </div>

      <div className="sw-intro" data-reveal>
        <div className="sw-heading-block">
          <h2 id="selected-work-heading">Good design makes<br />hard things feel <em>simple.</em></h2>
          <div className="sw-hand-note" aria-hidden="true">
            <span>pick one.<br />see how it works <b>→</b></span>
            <svg viewBox="0 0 120 60" focusable="false">
              <path d="M4 8 C38 1 73 7 83 27 C90 39 82 49 63 53" />
              <path d="M71 44 L63 53 L76 54" />
            </svg>
          </div>
        </div>
        <aside className="sw-intro-aside" aria-label="About this selection">
          <p>A collection of real projects where strategy, design and technology come together to create meaningful solutions.</p>
          <span className="sw-aside-rule" aria-hidden="true" />
          <span className="sw-aside-label">UI/UX · PRODUCT · CREATIVE</span>
        </aside>
      </div>

      <div className="sw-explorer-layout" data-reveal>
        <div className="sw-selector-column">
          <div className="sw-selector-list" role="group" aria-label="Select a project to preview">
            {projectList.map((item, index) => (
              <button
                key={item.slug}
                type="button"
                className={`sw-project-card ${item.slug === project.slug ? 'is-selected' : ''}`}
                aria-pressed={item.slug === project.slug}
                aria-label={`Project ${String(index + 1).padStart(2, '0')}: ${item.title}. ${item.subtitle}. Preview project`}
                onClick={() => selectProject(item.slug)}
              >
                <span className="sw-card-top">
                  <span className="sw-card-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="sw-card-rule" aria-hidden="true" />
                  <span className="sw-card-category">{item.kicker}</span>
                </span>
                <span className="sw-card-bottom">
                  <span className="sw-card-copy">
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </span>
                  <span className="sw-card-arrow" aria-hidden="true">→</span>
                </span>
              </button>
            ))}
          </div>

          <div className="sw-pagination">
            <div className="sw-pagination-dots" role="group" aria-label="Choose featured project">
              {projectList.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  className={`sw-pagination-dot ${item.slug === project.slug ? 'is-current' : ''}`}
                  onClick={() => selectProject(item.slug)}
                  aria-label={`Show project ${index + 1}: ${item.title}`}
                  aria-pressed={item.slug === project.slug}
                />
              ))}
            </div>
            <span>CLICK A PROJECT TO PREVIEW</span>
          </div>
        </div>

        <article className="sw-preview-shell" aria-label={`${project.title} project preview`}>
          <div className="sw-preview-panel">
            <div className="sw-preview-topbar">
              <span className="sw-preview-project-tab">PROJECT {String(selectedIndex + 1).padStart(2, '0')}</span>
              <span className="sw-preview-category-tab">{project.kicker}</span>
              <div className="sw-preview-role-tags" aria-label="Project role">
                {roles.map(role => <span key={role}>{role}</span>)}
              </div>
            </div>

            <div className="sw-preview-image-frame">
              {screen && (
                <img
                  key={project.slug}
                  src={screen.src}
                  alt={screen.alt}
                  loading={selectedIndex === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              )}
            </div>

            <div className="sw-preview-information" aria-live="polite" aria-atomic="true">
              <div className="sw-preview-intro-row">
                <div className="sw-preview-description">
                  <span className="sw-preview-mini-mark" aria-hidden="true">///</span>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <div className="sw-preview-actions">
                  <Link className="sw-case-study-cta" to={`/work/${project.slug}`}>EXPLORE CASE STUDY <span aria-hidden="true">↗</span></Link>
                  <div className="sw-project-navigation">
                    <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project" title="Previous project">←</button>
                    <button type="button" onClick={() => moveProject(1)} aria-label="Next project" title="Next project">→</button>
                  </div>
                </div>
              </div>

              <div className="sw-project-meta">
                <div className="sw-meta-field">
                  <span>ROLE</span>
                  <strong>{project.role || 'UI/UX Design'}</strong>
                </div>
                <div className="sw-meta-field">
                  <span>PROJECT TYPE</span>
                  <strong>{project.kicker}</strong>
                </div>
                {hasLiveUrl && (
                  <a className="sw-live-link" href={project.live} target="_blank" rel="noopener noreferrer">
                    VIEW LIVE <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function FeaturedProject({ project, reverse }) {
  return (
    <article className={`featured-project ${reverse ? 'reverse' : ''}`} data-reveal>
      <Link to={`/work/${project.slug}`} className={`feature-visual tone-${project.tone}`}>
        <div className="feature-corner">
          <span>{project.number}</span>
          <span>{project.kicker}</span>
        </div>
        <div className="feature-image">
          <img src={project.image} alt={`${project.title} interface`} loading="lazy" decoding="async" />
        </div>
        <div className="feature-hover">
          <span>Open case study</span>
          <b>↗</b>
        </div>
      </Link>

      <div className="feature-copy">
        <div className="feature-index">{project.number} / 04</div>
        <div className="feature-text">
          <span className="feature-kicker">{project.role}</span>
          <h3>{project.title}</h3>
          <h4>{project.subtitle}</h4>
          <p>{project.summary}</p>
          <Link className="feature-link" to={`/work/${project.slug}`}>
            See how I approached it <span>↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

function useLocalInView() {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    }, { threshold: 0.22, rootMargin: '0px 0px -8% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function LensCard({ number, title, body, visual }) {
  const [ref, visible] = useLocalInView();
  return (
    <div ref={ref} className={`lens-card-shell ${visible ? 'is-in-view' : ''}`}>
      <PointerCard className="lens-card">
        <div className="lens-head">
          <span>{number}</span>
          <h3>{title}</h3>
        </div>
        <p>{body}</p>
        <div className="lens-art">{visual}</div>
      </PointerCard>
    </div>
  );
}

function UnderstandVisual() {
  return (
    <div className="lens-visual lens-understand-v">
      <div className="understand-fragments">
        <span className="uf uf-problem">Problem</span>
        <span className="uf uf-content">Content</span>
        <span className="uf uf-user">User</span>
        <span className="uf uf-structure">Structure</span>
        <span className="uf uf-action">Action</span>
      </div>
      <div className="understand-structure">
        <span className="hierarchy-line strong" />
        <span className="hierarchy-line medium" />
        <span className="hierarchy-row"><i /><i /><i /></span>
        <span className="hierarchy-row short"><i /><i /></span>
      </div>
      <div className="understand-label">CLEAR INTERFACE</div>
    </div>
  );
}

function ConnectVisual() {
  const [active, setActive] = React.useState(null);
  const nodes = [
    ['content', 'Content', 16, 24],
    ['user', 'User', 51, 17],
    ['action', 'Action', 73, 46],
    ['state', 'State', 45, 69],
    ['interface', 'Interface', 20, 67]
  ];
  const lines = [['content','user'],['user','action'],['content','interface'],['interface','state'],['state','action']];
  const positions = Object.fromEntries(nodes.map(([id,,x,y]) => [id,{x,y}]));
  return (
    <div className={`lens-visual lens-connect-v ${active ? 'has-active' : ''}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {lines.map(([a,b]) => <line key={`${a}-${b}`} className={`connect-line ${active && active !== a && active !== b ? 'quiet' : ''}`} x1={positions[a].x} y1={positions[a].y} x2={positions[b].x} y2={positions[b].y} />)}
      </svg>
      {nodes.map(([id,label,x,y]) => (
        <button
          key={id}
          type="button"
          className={`connect-node node-${id} ${active === id ? 'active' : ''}`}
          style={{left:`${x}%`,top:`${y}%`}}
          onMouseEnter={() => setActive(id)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(id)}
          onBlur={() => setActive(null)}
          aria-label={`${label} relationship node`}
        >
          <i />
          <span>{label}</span>
        </button>
      ))}
      <span className="connect-caption">CONTENT → RELATIONSHIP → INTERACTION</span>
    </div>
  );
}

function RefineVisual() {
  return (
    <div className="lens-visual lens-refine-v">
      <div className="refine-noise">
        <span className="rn rn-1">Label</span><span className="rn rn-2">Secondary action</span><span className="rn rn-3">More options</span>
        <span className="rn rn-4">Details</span><span className="rn rn-5">Duplicate</span><span className="rn rn-6">Cancel</span>
      </div>
      <div className="refine-clean">
        <div className="refine-clean-title">Clear hierarchy</div>
        <div className="refine-clean-rule" />
        <button type="button">One obvious action <span>↗</span></button>
      </div>
      <div className="refine-caption"><span>TOO MUCH</span><b>→</b><strong>JUST ENOUGH</strong></div>
    </div>
  );
}

function HowThinkVisual() {
  const [selectedId, setSelectedId] = React.useState(null);
  const [hoveredId, setHoveredId] = React.useState(null);
  const [focusedId, setFocusedId] = React.useState(null);

  const concepts = [
    {
      id: 'structure',
      number: '01',
      label: 'Structure',
      summary: 'Information · hierarchy',
      description: 'Organize information so people can understand what matters and where to go next.',
      practical: ['Hierarchy', 'Content', 'Navigation'],
      mark: 'IA'
    },
    {
      id: 'interaction',
      number: '02',
      label: 'Interaction',
      summary: 'Actions · states · feedback',
      description: 'Make actions, system responses and navigation feel predictable and clear.',
      practical: ['States', 'Feedback', 'Flow'],
      mark: '↔'
    },
    {
      id: 'visual',
      number: '03',
      label: 'Visual',
      summary: 'Type · spacing · contrast',
      description: 'Use hierarchy, typography and spacing to make the interface easier to scan and understand.',
      practical: ['Typography', 'Spacing', 'Contrast'],
      mark: 'Aa'
    },
    {
      id: 'implementation',
      number: '04',
      label: 'Implementation',
      summary: 'Responsive · reusable UI',
      description: 'Translate design decisions into responsive, reusable interfaces that work across devices.',
      practical: ['Responsive', 'Components', 'Behaviour'],
      mark: '</>'
    }
  ];

  const previewId = hoveredId || focusedId || selectedId;
  const activeConcept = concepts.find(concept => concept.id === previewId);

  const clearSelection = () => {
    setSelectedId(null);
    setHoveredId(null);
    setFocusedId(null);
  };

  const selectConcept = id => {
    setSelectedId(id);
    setHoveredId(null);
  };

  return (
    <div className={`about-graphic how-think ${previewId ? 'has-active' : ''} ${selectedId ? 'has-selection' : ''}`}>
      <div className="think-map-header">
        <span>HOW I THINK</span>
        <span>SELECT A DISCIPLINE <b aria-hidden="true">↗</b></span>
      </div>

      <div className="think-map-stage">
        <svg className="think-lines" viewBox="0 0 650 390" preserveAspectRatio="none" aria-hidden="true">
          <circle className="think-ring think-ring-outer" cx="325" cy="195" r="145" />
          <circle className="think-ring think-ring-inner" cx="325" cy="195" r="97" />
          <circle className="think-ring think-ring-core" cx="325" cy="195" r="62" />
          <path className={`think-branch branch-structure ${previewId === 'structure' ? 'is-related' : ''}`} d="M325 133 C325 117 325 107 325 94" />
          <path className={`think-branch branch-interaction ${previewId === 'interaction' ? 'is-related' : ''}`} d="M387 195 C408 195 421 195 439 195" />
          <path className={`think-branch branch-visual ${previewId === 'visual' ? 'is-related' : ''}`} d="M325 257 C325 273 325 286 325 297" />
          <path className={`think-branch branch-implementation ${previewId === 'implementation' ? 'is-related' : ''}`} d="M263 195 C243 195 228 195 211 195" />
          <circle className={`think-connector-dot dot-structure ${previewId === 'structure' ? 'is-related' : ''}`} cx="325" cy="112" r="3.5" />
          <circle className={`think-connector-dot dot-interaction ${previewId === 'interaction' ? 'is-related' : ''}`} cx="411" cy="195" r="3.5" />
          <circle className={`think-connector-dot dot-visual ${previewId === 'visual' ? 'is-related' : ''}`} cx="325" cy="279" r="3.5" />
          <circle className={`think-connector-dot dot-implementation ${previewId === 'implementation' ? 'is-related' : ''}`} cx="238" cy="195" r="3.5" />
        </svg>

        <div className="how-think-grid" aria-hidden="true" />
        <div className="think-orbit">
          {concepts.map(concept => {
            const isSelected = selectedId === concept.id;
            const isHighlighted = previewId === concept.id;
            return (
              <button
                key={concept.id}
                type="button"
                className={`think-node think-${concept.id} ${isSelected ? 'is-selected' : ''} ${isHighlighted ? 'is-highlighted' : ''}`}
                aria-label={`${concept.number}, ${concept.label}. ${concept.description}`}
                aria-pressed={isSelected}
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse') setHoveredId(concept.id);
                }}
                onPointerLeave={() => setHoveredId(null)}
                onFocus={() => setFocusedId(concept.id)}
                onBlur={() => setFocusedId(null)}
                onClick={() => selectConcept(concept.id)}
              >
                <span className="think-node-mark" aria-hidden="true">{concept.mark}</span>
                <span className="think-node-copy">
                  <span className="think-node-number">{concept.number}</span>
                  <strong>{concept.label}</strong>
                  <small>{concept.summary}</small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="graphic-center think-center" aria-label="UI / UX at the centre of the design process">
          <span>UI</span><i aria-hidden="true">/</i><span>UX</span>
          <small>DESIGN</small>
        </div>
      </div>

      <div className={`think-detail ${activeConcept ? 'is-active' : ''}`} aria-live="polite" aria-atomic="true">
        {activeConcept ? (
          <>
            <div className="think-detail-top">
              <span>DESIGN LENS <b>/ {activeConcept.number}</b></span>
              {selectedId && <button type="button" className="think-reset" onClick={clearSelection}>CLEAR SELECTION <span aria-hidden="true">↺</span></button>}
            </div>
            <div className="think-detail-main">
              <span className="think-detail-index">{activeConcept.number}</span>
              <div className="think-detail-copy">
                <h3>{activeConcept.label}</h3>
                <p>{activeConcept.description}</p>
                <div className="think-practical"><span>IN PRACTICE</span>{activeConcept.practical.map(item => <b key={item}>{item}</b>)}</div>
              </div>
            </div>
          </>
        ) : (
          <div className="think-detail-default">
            <span>EXPLORE HOW I THINK</span>
            <p>Select or focus a discipline to see how it informs my design approach.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Work() {
  useReveal();

  return (
    <div className="page container page-top work-page">
      <div className="page-heading split-heading" data-reveal>
        <div>
          <div className="eyebrow"><span className="dot" /> WORK</div>
          <h1>Selected work, with the thinking behind it.</h1>
        </div>
        <p>Four projects across professional services, complex intelligence, travel products and creative portfolio design.</p>
      </div>

      <div className="work-archive">
        {projectList.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </div>
  );
}

function ProjectPage({ project }) {
  useReveal();

  if (project.slug === 'vidhinaad') {
    return <VidhinaadCaseStudy project={project} />;
  }

  if (project.slug === 'crimenet') {
    return <CrimenetCaseStudy project={project} />;
  }

  if (project.slug === 'trak-twin') {
    return <TrakTwinCaseStudy project={project} />;
  }

  if (project.slug === 'artist-portfolio') {
    return <ArtistPortfolioCaseStudy project={project} />;
  }

  return (
    <div className={`case-study page-top case-${project.tone}`}>
      <section className="case-hero container" data-reveal>
        <div className="case-topline">
          <span className="eyebrow"><span className="dot" /> PROJECT {project.number}</span>
          <Link className="case-back" to="/work">← All work</Link>
        </div>

        <div className="case-title-wrap">
          <div>
            <span className="case-kicker">{project.kicker}</span>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <div className="case-facts">
            <div><span>ROLE</span><strong>{project.role}</strong></div>
            <div><span>FOCUS</span><strong>Information architecture · Interaction · UI</strong></div>
            <div><span>LINK</span><a href={project.live} target="_blank" rel="noreferrer">Open live product ↗</a></div>
          </div>
        </div>
      </section>

      <section className="case-image-wrap container" data-reveal>
        <div className="case-image-ambient" />
        <div className="case-image">
          <img src={project.image} alt={`${project.title} full project preview`} loading="eager" decoding="async" />
          <div className="case-image-caption">
            <span>{project.number} / FINAL INTERFACE</span>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
      </section>

      <CaseSection title="The problem" index="01"><p>{project.problem}</p></CaseSection>
      <CaseSection title="Who is it for?" index="02"><p>{project.users}</p></CaseSection>
      <CaseSection title="My responsibility" index="03"><p>{project.responsibility}</p></CaseSection>

      <section className="case-section case-workflow" data-reveal>
        <div className="container">
          <div className="case-section-top">
            <span>04</span>
            <div className="case-section-label">THE WORKFLOW</div>
          </div>
          <div className="case-flow-line" />
          <div className="case-workflow-grid">
            {project.workflow.map((step, i) => (
              <div className="case-flow-step" key={step}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-section case-decisions" data-reveal>
        <div className="container">
          <div className="case-section-top">
            <span>05</span>
            <div className="case-section-label">KEY DESIGN DECISIONS</div>
          </div>
          <div className="decision-list">
            {project.decisions.map(([title, body], i) => (
              <DecisionRow key={title} index={i + 1} title={title} body={body} />
            ))}
          </div>
        </div>
      </section>

      <section className="case-end container" data-reveal>
        <div>
          <div className="eyebrow"><span className="dot" /> TAKE A CLOSER LOOK</div>
          <h2>See the product in context.</h2>
        </div>
        <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Open project <span>↗</span></a>
      </section>
    </div>
  );
}


function ArtistPortfolioCaseStudy({ project }) {
  const artworks = [
    { title: 'Demon Slayer', category: 'Anime', year: '2026', medium: 'Graphite / Pencil', image: artDemon },
    { title: 'Dragon', category: 'Illustration', year: '2026', medium: 'Graphite / Pencil', image: artDragon },
    { title: 'Eiffel Tower', category: 'Ink', year: '2026', medium: 'Fineliner / Ink', image: artEiffel },
    { title: 'The Eye', category: 'Portraits', year: '2026', medium: 'Graphite / Pencil', image: artEye },
    { title: 'Hanuman', category: 'Mythology', year: '2026', medium: 'Graphite / Pencil', image: artHanuman },
    { title: 'Luffy', category: 'Anime', year: '2026', medium: 'Graphite / Pencil', image: artLuffy },
    { title: 'Old Soul', category: 'Portraits', year: '2026', medium: 'Graphite / Pencil', image: artOldMan },
    { title: 'Colour Study', category: 'Painting', year: '2026', medium: 'Mixed Media', image: artPainting },
    { title: 'Virat', category: 'Portraits', year: '2026', medium: 'Graphite / Pencil', image: artVirat },
    { title: 'Heisenberg', category: 'Portraits', year: '2026', medium: 'Graphite / Pencil', image: artWalter }
  ];

  const journey = [
    ['INTRODUCE', 'Understand who created the work.'],
    ['DISCOVER', 'Enter the selected collection.'],
    ['FILTER', 'Narrow the collection when a visitor has a specific interest.'],
    ['VIEW', 'Open an artwork in a focused viewing state.'],
    ['UNDERSTAND', 'See title, category, year and medium.'],
    ['CONNECT', 'Move naturally toward Contact.']
  ];

  const decisions = [
    ['01', 'ARTWORK-FIRST PRESENTATION', 'The interface could compete with the artwork.', 'Use the UI as a frame because the artwork is the actual content.', 'Hero + Works visual evidence'],
    ['02', 'EXPRESSIVE VISUAL DIRECTION', 'A generic gallery would not communicate the artist’s personality.', 'Use warm paper, expressive typography, thin linework and controlled colour accents.', 'Hero / About visual evidence'],
    ['03', 'FOCUSED ARTWORK EXPLORATION', 'A thumbnail grid is not enough for studying individual work.', 'Use a dedicated artwork viewer with metadata and Previous / Next navigation.', 'Artwork viewer interaction'],
    ['04', 'RESPONSIVE EXPERIENCE', 'Artwork-heavy compositions can break on small screens.', 'Adapt layout and artwork presentation across breakpoints while preserving the work.', 'Responsive behavior'],
  ];

  const screenshot = (item, className = '') => (
    <div className={`ap-visual ${className}`}>
      <img src={item.image} alt={item.title} loading="lazy" />
      <div className="ap-visual-meta"><span>{item.category}</span><strong>{item.title}</strong><span>{item.year} · {item.medium}</span></div>
    </div>
  );

  return (
    <div className="case-study page-top case-artist-portfolio">
      <section className="case-hero container ap-hero" data-reveal>
        <div className="case-topline">
          <span className="eyebrow"><span className="dot" /> PROJECT {project.number}</span>
          <Link className="case-back" to="/work">← All work</Link>
        </div>
        <div className="case-title-wrap">
          <div><span className="case-kicker">CREATIVE PORTFOLIO</span><h1>ART PORTFOLIO</h1><p>An interactive artist portfolio designed to present artwork in a more engaging and visually expressive way while communicating the artist’s identity and creative process.</p></div>
          <div className="case-facts"><div><span>ROLE</span><strong>UI/UX Design</strong></div><div><span>TYPE</span><strong>Personal UI/UX Project</strong></div><div><span>FOCUS</span><strong>Information Architecture · Interaction Design · Visual Storytelling</strong></div><div><span>COLLECTION</span><strong>10 selected artworks</strong></div></div>
        </div>
        <div className="ap-live-evidence"><CaseStudyImage src={artPortfolioHeroShot} alt="Actual desktop homepage of Lakshay Pareek's artist portfolio" loading="eager" /></div>
      </section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>01</span><div className="case-section-label">THE PROBLEM</div></div><div className="ap-split ap-problem"><div><h2>A collection of artwork shouldn’t feel like a file dump.</h2><p>A conventional static gallery can show images without giving visitors much sense of the artist, hierarchy or discovery. I wanted a guided but non-linear experience where visitors could understand who I am, explore different kinds of work, inspect individual pieces and reach out naturally.</p></div><div className="ap-problem-grid">{[['01','LIMITED CONTEXT','An image alone says little about its creator.'],['02','WEAK DISCOVERY','A mixed collection can become repetitive or difficult to navigate.'],['03','POOR VIEWING EXPERIENCE','A thumbnail grid does not necessarily provide an ideal way to study individual work.']].map(([n,t,d])=><div key={n}><span>{n}</span><strong>{t}</strong><p>{d}</p></div>)}</div></div></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>02</span><div className="case-section-label">AUDIENCE + GOALS</div></div><div className="ap-split"><div><h2>Designed for people who want to explore the work and the artist behind it.</h2><p>Primary audience: people exploring the artwork, including art enthusiasts and people considering a commission or collaboration.</p><div className="ap-tag-row"><span>Potential commissioners</span><span>Creative collaborators</span><span>Social-media visitors</span><span>Recruiters evaluating UI/UX work</span></div></div><div className="ap-goals"><span>VISITOR GOALS</span>{['Discover the artist','Scan the collection','Filter by interest','Open individual work','Understand artwork context','Continue exploring','Contact the artist'].map((x,i)=><div key={x}><b>{String(i+1).padStart(2,'0')}</b>{x}</div>)}</div></div></div></section>

      <section className="case-section ap-section ap-collection" data-reveal>
        <div className="container">
          <div className="case-section-top">
            <span>03</span>
            <div className="case-section-label">CURATING THE COLLECTION</div></div>
            <div className="ap-intro"><h2>The portfolio is a selected studio wall, not an archive.</h2><p>The collection contains 10 selected works so the portfolio feels focused rather than like a complete archive. The work spans portraits, characters, mythology, architecture, illustration, ink and colour-led experiments.</p></div>
            
                <CaseStudyImage src={artPortfolioCollectionShot} alt="Actual Art Portfolio works collection with artwork tiles and category navigation" className="ap-collection-shot" /></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>04</span><div className="case-section-label">INFORMATION ARCHITECTURE</div></div><div className="ap-ia"><div className="ap-ia-node root">HOME</div><div className="ap-ia-line"/><div className="ap-ia-children"><div><strong>ABOUT</strong><span>Establish authorship + identity</span></div><div><strong>WORKS</strong><span>Primary discovery destination</span></div><div><strong>CONTACT</strong><span>Next step after interest</span></div></div></div><p className="ap-note">The implementation is a single-page experience using anchored navigation. The structure keeps the artwork close: Home introduces, About establishes authorship, Works drives discovery and Contact provides the next step.</p></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>05</span><div className="case-section-label">THE VISITOR JOURNEY</div></div><h2>From meeting the artist to exploring the work.</h2><div className="ap-journey">{journey.map(([t,d],i)=><div key={t} className="ap-journey-step"><span>{String(i+1).padStart(2,'0')}</span><strong>{t}</strong><p>{d}</p>{i<journey.length-1&&<b>↓</b>}</div>)}</div><div className="ap-journey-line"><span>INTRODUCE</span><i>→</i><span>DISCOVER</span><i>→</i><span>FILTER</span><i>→</i><span>VIEW</span><i>→</i><span>UNDERSTAND</span><i>→</i><span>CONNECT</span></div></div></section>

      <section className="case-section ap-section ap-feature" data-reveal><div className="container"><div className="case-section-top"><span>06</span><div className="case-section-label">ARTWORK-FIRST PRESENTATION</div></div><div className="ap-feature-grid"><div><h2>The interface frames the artwork. It doesn’t compete with it.</h2><p>The visual system adds personality while keeping the artwork dominant. Motion, colour accents, cards and navigation are supporting layers rather than the main visual subject.</p><div className="ap-principle"><span>HIERARCHY</span><strong>ARTWORK → ARTIST IDENTITY → EXPERIENCE → UI DECORATION</strong></div></div>{screenshot(artworks[7], 'ap-feature-visual')}</div></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>07</span><div className="case-section-label">DESIGNING ARTWORK DISCOVERY</div></div><div className="ap-split ap-discovery"><div>{screenshot(artworks[0])}</div><div><h2>Give visitors freedom to browse, with filters when they need them.</h2><div className="ap-evidence-list"><div><strong>CURATED ORDER</strong><p>Artwork is arranged as a selected sequence rather than a database.</p></div><div><strong>OPTIONAL FILTERING</strong><p>Visitors can filter by broad interest when they already know what kind of work they want to see.</p></div><div><strong>VISUAL PRIORITY</strong><p>Artwork remains the main discovery cue.</p></div></div><p>Filtering is an optional shortcut, not the main navigation model. Visitors can browse naturally or narrow the collection by interest.</p></div></div></div></section>

      <section className="case-section ap-section ap-viewer" data-reveal><div className="container"><div className="case-section-top"><span>08</span><div className="case-section-label">DESIGNING THE ARTWORK VIEWER</div></div><div className="ap-viewer-head"><h2>A gallery needs a viewing experience, not just a grid.</h2><p>The implemented viewer turns a static gallery card into an intentional viewing task: focus on one piece, retain its context, and move through the collection without returning to the grid.</p></div><CaseStudyImage src={artPortfolioViewerShot} alt="Actual focused artwork viewer showing the selected artwork and contextual details" className="ap-viewer-product-shot" /><div className="ap-viewer-features">{[['01','FOCUSED VIEWING','Clicking artwork opens a focused modal-style viewer.'],['02','PRESERVED COMPOSITION','object-fit: contain keeps the piece from being unnecessarily cropped.'],['03','CONTEXT','Title, category, year and medium remain visible.'],['04','PREVIOUS / NEXT','Visitors can move through adjacent artworks without closing the viewer.'],['05','ESCAPE','The viewer can be closed with Escape.'],['06','BACKGROUND LOCK','Background scrolling is locked while the viewer is open.']].map(([n,t,d])=><div key={n}><span>{n}</span><strong>{t}</strong><p>{d}</p></div>)}</div></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>09</span><div className="case-section-label">BUILDING THE ARTIST IDENTITY</div></div><div className="ap-split ap-identity"><div><h2>The collection needed an author, not just an interface.</h2><p>The About section establishes authorship before visitors enter deeper exploration, while remaining concise enough to keep the artwork close to the front of the experience.</p><div className="ap-identity-tags">{['GRAPHITE','INK','COLOUR','PORTRAITS','CHARACTERS','MYTHOLOGY','ILLUSTRATION','OBSERVATION','DETAIL','PATIENCE'].map(x=><span key={x}>{x}</span>)}</div></div><div className="ap-character ap-about-screenshot-wrap"><CaseStudyImage src={artPortfolioAboutShot} alt="Actual About section introducing the artist and creative identity" className="ap-about-shot" /></div></div></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>10</span><div className="case-section-label">RESPONSIVE EXPERIENCE</div></div><div className="ap-responsive"><div><h2>The studio wall adapts without losing its character.</h2><p>The source implementation adapts the artwork layout, navigation and spacing across breakpoints while keeping the artwork proportions visible and the viewer focused. No separate mobile screenshots are claimed here; the evidence is the responsive frontend implementation itself.</p></div><div className="ap-responsive-evidence-note"><span>SCREENSHOT EVIDENCE</span><p>No separate desktop, tablet or mobile captures were supplied for this project beyond the product screenshots shown elsewhere in this case study. Responsive behavior is part of the frontend implementation; no simulated device layouts are presented as actual screenshots.</p></div></div></div></section>

      <section className="case-section ap-section ap-walkthrough" data-reveal><div className="container"><div className="case-section-top"><span>11</span><div className="case-section-label">FINAL PRODUCT WALKTHROUGH</div></div><div className="ap-walkthrough-intro"><h2>The final experience, from arrival to contact.</h2><p>The product is a one-page interactive artist portfolio: the content is curated, discovery is optional, and individual work gets its own focused viewing moment. The screens above show the specific interactions in context; this full-page capture lets you inspect the overall composition without repeating those screenshots.</p></div><CaseStudyImage src={artPortfolioFinalShot} alt="Full-page capture of the finished artist portfolio, from landing experience through the artwork collection and contact" mode="scroll" className="ap-final-product-shot" /></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>12</span><div className="case-section-label">KEY DESIGN DECISIONS</div></div><div className="ap-decisions">{decisions.map(([n,t,p,d,e])=><div key={n} className="ap-decision"><div className="ap-decision-head"><span>{n}</span><strong>{t}</strong></div><div><small>PROBLEM</small><p>{p}</p></div><div><small>DECISION</small><p>{d}</p></div><div><small>WHY</small><p>{t==='ARTWORK-FIRST PRESENTATION'?'The artwork is the actual content.':t==='EXPRESSIVE VISUAL DIRECTION'?'Create a recognizable studio-wall atmosphere.':t==='FOCUSED ARTWORK EXPLORATION'?'Give each piece its own viewing moment without losing collection context.':'Preserve the composition and interaction model across screen sizes.'}</p></div><div className="ap-evidence"><small>VISUAL EVIDENCE</small><span>{e}</span></div></div>)}</div></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>13</span><div className="case-section-label">OUTCOME</div></div><div className="ap-outcome"><div><h2>A digital studio wall built around the work.</h2><p>The result is a focused interactive artist portfolio that combines curated artwork, artist context, category discovery and focused artwork viewing in one responsive experience.</p><p>Instead of treating the artwork as a list of images, the portfolio makes the presentation itself part of the experience.</p></div><div className="ap-outcome-points"><span>10 selected artworks</span><span>Category filtering</span><span>Artwork metadata</span><span>Focused viewer</span><span>Previous / Next navigation</span><span>Responsive frontend</span></div></div></div></section>

      <section className="case-section ap-section" data-reveal><div className="container"><div className="case-section-top"><span>14</span><div className="case-section-label">REFLECTION</div></div><div className="ap-reflection"><div><h2>What I learned</h2><p>Artwork needs a viewing system, not just a grid.</p><p>Designing the portfolio made me think more carefully about the relationship between content and interface. The UI can add personality and guidance, but it should remain secondary to the artwork itself.</p></div><div><h2>What I would improve in V2</h2><p>I would test the browsing flow with real viewers and refine discovery, accessibility and artwork-detail presentation based on observed behaviour.</p></div></div></div></section>

      <section className="case-end container ap-end" data-reveal><div><div className="eyebrow"><span className="dot" /> LIVE PROJECT</div><h2>See the artist portfolio in the browser.</h2><p>A personal frontend project built around artwork discovery, visual storytelling and focused viewing.</p></div><div className="ap-end-actions"><a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">View the portfolio <span>↗</span></a><Link className="button button-secondary" to="/work/trak-twin">Next case study <span>→</span></Link></div></section>
    </div>
  );
}

function VidhinaadCaseStudy({ project }) {
  const ia = [
    ['Home', 'Positioning', 'Trust / credibility', 'Practice areas', 'Why choose', 'Founding partners', 'Consultation CTA'],
    ['About', 'Mission', 'Vision', 'Values', 'Reasons to choose'],
    ['Services', 'Practice areas', 'Detailed services', 'How we work', 'Industries served'],
    ['Contact', 'Consultation / enquiry form'],
  ];

  const journey = [
    ['01', 'Land on Home', 'Understand what VIDHINAAD is and the kind of legal help it provides.'],
    ['02', 'Review practice areas', 'Identify a relevant area without reading the entire site.'],
    ['03', 'Build confidence', 'Use credibility, reasons to choose and partner expertise to continue evaluating.'],
    ['04', 'See consultation CTA', 'Move naturally from evaluation to the next action.'],
    ['05', 'Open Contact', 'Reach a dedicated consultation experience.'],
    ['06', 'Submit enquiry', 'Provide the minimum context needed and receive confirmation.'],
  ];

  const decisions = [
    ['01', 'Restrained visual identity', 'The site needed authority without feeling cold or dated.', 'Navy and warm ivory form the base, with restrained gold accents and serif-led display moments.'],
    ['02', 'Home-page information hierarchy', 'Visitors need immediate positioning and enough evidence to continue evaluating.', 'The page progressively moves from positioning → credibility → practice areas → reasons to choose → partners → consultation.'],
    ['03', 'Consultation actions stay visible', 'A visitor may become ready to enquire at different points in the journey.', 'Consultation actions remain available through sticky navigation and meaningful points in the experience without making the site feel aggressively sales-led.'],
    ['04', 'Progressive service disclosure', 'A long legal-service list can become difficult to scan.', 'Services are grouped into practice areas, with additional detail revealed through expandable content.'],
    ['05', 'Responsive behavior is structural', 'The same information has to remain usable on smaller screens.', 'Grids collapse, navigation simplifies, forms reflow and paired actions stack rather than simply shrinking the desktop layout.'],
  ];

  return (
    <div className="case-study page-top case-navy case-vidhinaad">
      <section className="case-hero container" data-reveal>
        <div className="case-topline">
          <span className="eyebrow"><span className="dot" /> PROJECT 01 · REAL CLIENT WORK</span>
          <Link className="case-back" to="/work">← All work</Link>
        </div>
        <div className="case-title-wrap">
          <div>
            <span className="case-kicker">LEGAL PRACTICE</span>
            <h1>VIDHINAAD</h1>
            <p>A responsive legal-practice website designed to make expertise easier to understand, establish credibility and give prospective clients a clear path to consultation.</p>
          </div>
          <div className="case-facts">
            <div><span>ROLE</span><strong>UI/UX Designer + Frontend Developer</strong></div>
            <div><span>DELIVERED</span><strong>Live responsive website</strong></div>
            <div><span>LINK</span><a href={project.live} target="_blank" rel="noreferrer">Open live website ↗</a></div>
          </div>
        </div>
      </section>

      <section className="case-image-wrap container" data-reveal>
        <div className="case-image-ambient" />
        <div className="case-image">
          <CaseStudyImage src={vidhinaadHomeDesktopShot} alt="VIDHINAAD desktop homepage showing its positioning, consultation actions and visual direction" loading="eager" className="v-home-desktop-shot" />
          <div className="case-image-caption"><span>FINAL INTERFACE / DESKTOP</span><span>VIDHINAAD.COM</span></div>
        </div>
      </section>

      <section className="case-section case-snapshot" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>00</span><div className="case-section-label">PROJECT SNAPSHOT</div></div>
          <div className="v-snapshot-grid">
            <div><span>PROJECT</span><strong>VIDHINAAD</strong></div>
            <div><span>TYPE</span><strong>Real legal practice / service website</strong></div>
            <div><span>ROLE</span><strong>UI/UX Design + Frontend Development</strong></div>
            <div><span>STATUS</span><strong>Live</strong></div>
            <div><span>STACK</span><strong>React · Vite · Tailwind CSS · React Router · Framer Motion</strong></div>
            <div><span>DELIVERY</span><strong>Responsive production website + enquiry flow</strong></div>
          </div>
        </div>
      </section>

      <CaseSection title="Context / challenge" index="01">
        <p>Potential clients needed to understand who VIDHINAAD is, what legal problems it can help with, why they should trust the firm, who is behind the practice and what they should do next. The challenge was to communicate broad legal expertise without overwhelming visitors with dense information.</p>
      </CaseSection>

      <section className="case-section case-users" data-reveal>
        <div className="container case-text-grid">
          <div className="case-section-top"><span>02</span><div className="case-section-label">USERS + GOALS</div></div>
          <div className="v-users-content">
            <div className="v-user-groups">
              <div><span>PRIMARY</span><strong>Business owners, startup founders and individuals seeking legal assistance.</strong></div>
              <div><span>SECONDARY</span><strong>Existing clients, referrals, professional contacts and visitors evaluating the firm.</strong></div>
            </div>
            <div className="v-question-list">
              <div className="v-question-heading">The experience should help a visitor answer:</div>
              {['What does VIDHINAAD do?', 'Can VIDHINAAD help with my legal need?', 'What services are available?', 'Who are the professionals behind the firm?', 'Why should I trust them?', 'What should I do next?'].map((q, i) => <div key={q}><span>{String(i+1).padStart(2,'0')}</span><strong>{q}</strong></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="case-section case-ia" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>03</span><div className="case-section-label">INFORMATION ARCHITECTURE</div></div>
          <div className="v-ia-intro"><h2>Keep the evaluation journey shallow, but complete.</h2><p>Founding Partners stays inside Home as an anchor section rather than becoming another top-level page. This keeps credibility close to positioning and services while avoiding unnecessary navigation depth.</p></div>
          <div className="v-ia-map">
            {ia.map(([title, ...items]) => <div className="v-ia-node" key={title}><div className="v-ia-title">{title}</div><div className="v-ia-items">{items.map(item => <span key={item}>{item}</span>)}</div></div>)}
          </div>
          <CaseStudyImage src={vidhinaadServicesShot} alt="VIDHINAAD services page showing the practice-area hierarchy and service details" mode="scroll" className="v-services-shot" />
          <div className="v-ia-footer"><span>HOME</span><b>→</b><span>ABOUT</span><b>→</b><span>SERVICES</span><b>→</b><span>CONTACT</span><em>Founding Partners remains an intentional Home anchor.</em></div>
        </div>
      </section>

      <section className="case-section case-journey" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>04</span><div className="case-section-label">USER JOURNEY</div></div>
          <div className="v-journey-grid">{journey.map(([n,t,d]) => <div className="v-journey-step" key={n}><span>{n}</span><div><strong>{t}</strong><p>{d}</p></div></div>)}</div>
          <div className="v-alt-routes"><span>ALTERNATIVE ROUTES</span><strong>Home → Services → Relevant service → Consultation → Contact</strong><strong>Home → About → Consultation → Contact</strong><strong>Home → Founding Partners → Consultation → Contact</strong></div>
          <CaseStudyImage src={vidhinaadPartnersShot} alt="VIDHINAAD Founding Partners section showing the legal team and professional presentation" className="v-partners-shot" />
        </div>
      </section>

      <section className="case-section case-iteration" data-reveal>
        <div className="container case-text-grid">
          <div className="case-section-top"><span>05</span><div className="case-section-label">EARLY STRUCTURE & ITERATION</div></div>
          <div className="v-iteration">
            <h2>No fabricated wireframes. The final interface is the evidence.</h2>
            <p>There are no formal saved low-fidelity wireframes in the project materials. The experience was developed iteratively at the section and component level, focusing on hierarchy, service grouping, CTA placement, responsive behavior and content structure.</p>
            <div className="v-iteration-points"><span>PAGE HIERARCHY</span><span>SERVICE GROUPING</span><span>CTA PLACEMENT</span><span>RESPONSIVE BEHAVIOR</span><span>CONTENT STRUCTURE</span></div>
          </div>
        </div>
      </section>

      <section className="case-section case-visual-system" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>06</span><div className="case-section-label">VISUAL DIRECTION</div></div>
          <div className="v-visual-grid">
            <div className="v-palette"><div className="v-palette-swatch v-navy">DEEP NAVY</div><div className="v-palette-swatch v-gold">MUTED GOLD</div><div className="v-palette-swatch v-ivory">WARM IVORY</div><div className="v-palette-swatch v-white">LIGHT SURFACES</div><div className="v-palette-swatch v-ink">DARK TEXT</div></div>
            <div className="v-type-spec"><span>TYPE SYSTEM</span><h2>Editorial character.<br /><em>Interface clarity.</em></h2><p>Inter carries navigation, forms and body copy. A Cormorant Garamond-style serif treatment adds legal/editorial character to major display moments.</p></div>
          </div>
        </div>
      </section>

      <section className="case-section case-decisions v-decisions" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>07</span><div className="case-section-label">KEY DESIGN DECISIONS</div></div>
          <div className="v-decision-grid">{decisions.map(([n,t,p,r]) => <div className="v-decision-card" key={n}><span>{n}</span><h3>{t}</h3><div><small>PROBLEM</small><p>{p}</p></div><div><small>DECISION / WHY</small><p>{r}</p></div></div>)}</div>
        </div>
      </section>

      <section className="case-section case-final-experience" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>08</span><div className="case-section-label">FINAL EXPERIENCE</div></div>
          <div className="v-final-head"><h2>One product, five key moments.</h2><p>The final interface is organized around the questions a prospective client needs answered, from first impression through consultation.</p></div>
          <div className="v-final-visual"><CaseStudyImage src={vidhinaadHomeFullpageShot} alt="Full-page VIDHINAAD homepage capture showing the complete journey from positioning to consultation" mode="scroll" className="v-final-fullpage-shot" showHint={false} /><div className="v-final-overlay"><span>HOME / FULL-PAGE</span><strong>Positioning → credibility → services → partners → consultation</strong></div></div>
          <div className="v-page-moments">
            {[
              ['HOME', 'Orientation + conversion', 'The main page progressively answers what VIDHINAAD does, why it is credible and what to do next.'],
              ['ABOUT', 'Purpose + principles', 'Mission, vision, values and reasons to choose the firm move from high-level purpose to practical differentiation.'],
              ['SERVICES', 'Expertise discovery', 'Practice areas, detailed services, how the firm works and industries served help visitors determine relevance.'],
              ['FOUNDING PARTNERS', 'Credibility inside Home', 'Partner portraits, roles and expertise provide a scannable trust signal without adding another top-level route.'],
              ['CONTACT', 'Consultation flow', 'The enquiry form asks for the minimum context needed to understand the request and establish a contact method.']
            ].map(([t,s,d]) => <div key={t}><span>{t}</span><strong>{s}</strong><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="case-section case-responsive" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>09</span><div className="case-section-label">RESPONSIVE DESIGN</div></div>
          <div className="v-responsive-grid"><div className="v-responsive-copy"><h2>Designed to reflow, not merely shrink.</h2><p>The responsive implementation collapses multi-column layouts, simplifies navigation, stacks paired actions, moves forms to one column and adjusts spacing and type so important actions remain easy to reach.</p><div className="v-responsive-points"><span>GRID → STACK</span><span>DESKTOP NAV → MOBILE MENU</span><span>PAIRED CTAS → STACKED</span><span>FORMS → ONE COLUMN</span></div></div><div className="v-responsive-frame v-responsive-frame-real"><CaseStudyImage src={vidhinaadMobileShot} alt="VIDHINAAD mobile website screenshot showing the adapted navigation, hero and consultation actions" mode="portrait-scroll" className="v-mobile-shot" /></div></div>
        </div>
      </section>

      <section className="case-section case-interactions" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>10</span><div className="case-section-label">INTERACTION DESIGN</div></div>
          <div className="v-interaction-grid">{['Mobile navigation open / close','Hover states + CTA transitions','Smooth anchor scrolling','Founding Partners anchor navigation','Framer Motion reveal transitions','Contact form loading / success / error'].map((item,i)=><div key={item}><span>{String(i+1).padStart(2,'0')}</span><strong>{item}</strong></div>)}</div>
          <CaseStudyImage src={vidhinaadContactShot} alt="VIDHINAAD contact page showing consultation form and contact information" mode="scroll" className="v-contact-shot" />
          <p className="v-interaction-note">Motion is used as a supporting layer for hierarchy, feedback and continuity rather than decoration alone.</p>
        </div>
      </section>

      <section className="case-section case-components" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>11</span><div className="case-section-label">DESIGN SYSTEM / COMPONENTIZATION</div></div>
          <div className="v-component-grid">{['Navbar','Buttons','CTA blocks','Service components','Partner components','Contact components','Container / layout','Typography','Color tokens'].map((x,i)=><div key={x}><span>{String(i+1).padStart(2,'0')}</span><strong>{x}</strong></div>)}</div>
          <p className="v-component-note">Repeated patterns were implemented as reusable components so the website behaves like one coherent product rather than a collection of unrelated pages.</p>
        </div>
      </section>

      <section className="case-section case-production" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>12</span><div className="case-section-label">FROM DESIGN TO PRODUCTION</div></div>
          <div className="v-production-flow"><span>DESIGN THINKING</span><b>→</b><span>UI SYSTEM</span><b>→</b><span>RESPONSIVE IMPLEMENTATION</span><b>→</b><span>INTERACTION</span><b>→</b><span>CONTACT FLOW</span><b>→</b><span>LIVE DEPLOYMENT</span></div>
          <div className="v-stack"><span>React 19</span><span>Vite</span><span>Tailwind CSS 4</span><span>React Router DOM 7</span><span>Framer Motion</span><span>Resend</span><span>Zod</span><span>Vercel</span></div>
          <p className="v-production-note">I did not stop at static visual design. I translated the design into a working responsive product and connected the real enquiry flow to serverless email delivery.</p>
        </div>
      </section>

      <section className="case-section case-outcome" data-reveal>
        <div className="container case-text-grid">
          <div className="case-section-top"><span>13</span><div className="case-section-label">OUTCOME</div></div>
          <div className="v-outcome"><h2>A complete, live service experience.</h2><div className="v-outcome-list">{['Complete live responsive legal-practice website','Clear positioning and service discovery','Visible partner credibility','Multiple consultation entry points','Responsive mobile experience','Working enquiry form','Reusable component structure','Production deployment'].map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}</div><p>No conversion, analytics or enquiry uplift metrics are claimed because no measured before/after data is available.</p></div>
        </div>
      </section>

      <section className="case-section case-reflection" data-reveal>
        <div className="container">
          <div className="case-section-top"><span>14</span><div className="case-section-label">REFLECTION</div></div>
          <div className="v-reflection-grid"><div><h2>What I learned</h2>{['A service website is not only a visual exercise; hierarchy, navigation, CTA structure and contact flow have to work together.','Good UX can be framed around the sequence of user questions.','Consistency across typography, spacing, cards, CTA patterns and color makes a service website feel like one product.','Real browser implementation exposes constraints that are not visible in static compositions.','Responsive behavior needs to be designed intentionally.'].map((x,i)=><p key={x}><span>{String(i+1).padStart(2,'0')}</span>{x}</p>)}</div><div><h2>What I would improve in V2</h2>{['Analytics and event tracking','Usability testing around service discovery and enquiry','Accessibility review','Better SEO / structured content','Continued simplification of dense legal content on mobile'].map(x=><p key={x}>→ {x}</p>)}</div></div>
        </div>
      </section>

      <section className="case-end container" data-reveal>
        <div><div className="eyebrow"><span className="dot" /> LIVE PROJECT</div><h2>See VIDHINAAD in the browser.</h2></div>
        <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Open live website <span>↗</span></a>
      </section>
    </div>
  );
}


function CrimenetCaseStudy({ project }) {
  const workflow = [
    'CASE',
    'MULTI-SOURCE DATA',
    'ENTITY EXTRACTION',
    'IDENTITY RESOLUTION',
    'NETWORK EXPLORATION',
    'GEO + TIMELINE CONTEXT',
    'PATTERN DETECTION',
    'INVESTIGATIVE LEAD',
    'EVIDENCE REVIEW',
    'HUMAN VALIDATION',
    'REPORT',
    'INTEGRITY + AUDIT'
  ];

  const ia = [
    ['Command Center', 'Case orientation'],
    ['Data & AI', 'Source Ingestion · Entity Extraction · Historical Matching · Pattern Detection'],
    ['Network Intelligence', 'Historical Record Flow · Pattern Review · GIS Connected Network · Investigation Replay'],
    ['Entities', 'Entity context and relationship review'],
    ['Geo Intelligence', 'Spatial context'],
    ['Timeline', 'Temporal context'],
    ['Investigative Leads', 'Reviewable lead reasoning'],
    ['Reports', 'Traceable investigation output'],
    ['Integrity', 'Integrity checks'],
    ['Audit', 'Activity traceability']
  ];

  const decisions = [
    ['01', 'Graph + Map + Timeline', 'Investigators need different analytical lenses for the same case.', 'Relationship, spatial and temporal reasoning are treated as complementary views rather than competing dashboards.'],
    ['02', 'Evidence-backed investigative leads', 'A lead is difficult to challenge when it is reduced to a single score.', 'The lead experience exposes the reasoning and evidence needed for review.'],
    ['03', 'Uncertainty safeguards', 'Entity matching can look more certain than the available evidence supports.', 'The experience keeps confirmed, potential and no-match outcomes distinct.'],
    ['04', 'Persistent case / entity / lead context', 'Moving between modules can create orientation cost.', 'Case and active context remain visible while the investigator changes analytical lens.'],
    ['05', 'Provenance + integrity', 'Analytical output needs a traceable basis.', 'Source context and integrity are treated as part of the product experience, not an afterthought.']
  ];

  const interactions = [
    ['ENTITY SELECTION', 'Select an entity to shift the workspace into focused relationship context.', 'Keeps exploration contextual instead of forcing the investigator to rebuild the case mentally.'],
    ['GRAPH EXPLORATION', 'Move through connected entities and relationship paths from the network view.', 'Supports non-linear investigation without losing the active case context.'],
    ['LEAD REVIEW', 'Open a lead to inspect evidence, contradictions and missing context before validating it.', 'Turns an AI signal into a reviewable investigation task.'],
    ['EVIDENCE EXPANSION', 'Expand supporting source detail when deeper verification is required.', 'Lets the interface stay scannable while preserving access to the underlying basis.']
  ];

  return (
    <div className="case-study case-crimenet page-top">
      <section className="case-hero container" data-reveal>
        <div className="case-topline">
          <span className="eyebrow"><span className="dot" /> PROJECT {project.number}</span>
          <Link className="case-back" to="/work">← All work</Link>
        </div>

        <div className="case-title-wrap">
          <div>
            <span className="case-kicker">INVESTIGATION INTELLIGENCE</span>
            <h1>CRIMENET AI</h1>
            <p>An investigator-facing workspace that turns fragmented case data into connected, reviewable context across relationships, locations, timelines and evidence.</p>
          </div>
          <div className="case-facts">
            <div><span>ROLE</span><strong>UI/UX Design</strong></div>
            <div><span>PROJECT</span><strong>Smart India Hackathon 2026-oriented project</strong></div>
            <div><span>TYPE</span><strong>High-fidelity interactive prototype</strong></div>
            <div><span>FOCUS</span><strong>Information Architecture · Interaction Design · Complex Data Visualization · Explainable AI</strong></div>
            <div><span>LINK</span><a href={project.live} target="_blank" rel="noreferrer">Open live product ↗</a></div>
          </div>
        </div>
      </section>

      <section className="case-image-wrap container" data-reveal>
        <div className="case-image-ambient" />
        <div className="case-image">
          <CaseStudyImage src={crimenetCommandCenterShot} alt="CRIMENET AI Command Center showing the investigator workspace and case context" loading="eager" className="cr-command-center-shot" />
          <div className="case-image-caption">
            <span>02 / COMMAND CENTER</span>
            <span>HIGH-FIDELITY PROTOTYPE</span>
          </div>
        </div>
      </section>

      <section className="v-section v-problem" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>01</span><span>THE PROBLEM</span></div>
          <div className="v-lead-grid">
            <h2>Investigative intelligence is fragmented across sources.</h2>
            <p>Crime-related intelligence can be spread across case records, communications, financial transactions, vehicles, locations and other sources. The challenge was to help investigators understand the relationships between these signals without turning the experience into an overwhelming wall of data.</p>
          </div>
          <div className="v-three-up">
            {[
              ['01', 'Fragmented context', 'Important relationships are difficult to discover when information lives in separate records and systems.'],
              ['02', 'Cross-domain reasoning', 'Investigators need to reason across identity, relationships, location and time rather than follow a single linear record.'],
              ['03', 'Too much data, too little context', 'A dashboard can expose hundreds of signals without actually helping an investigator understand what matters.']
            ].map(([n,t,b]) => (
              <article className="v-problem-block" key={n}>
                <span>{n}</span><h3>{t}</h3><p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v-section v-audience" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>02</span><span>WHO IS IT FOR?</span></div>
          <div className="v-audience-grid">
            <div>
              <span className="v-mini-label">PRIMARY USER</span>
              <h2>Designed for investigators, not passive dashboard users.</h2>
              <div className="v-user-tag">Investigator / Intelligence Analyst</div>
            </div>
            <div className="v-task-chain">
              {['Open a case', 'Understand entities', 'Discover relationships', 'Identify patterns', 'Review leads', 'Inspect evidence', 'Decide what deserves further investigation'].map((x,i) => (
                <div key={x}><span>{String(i+1).padStart(2,'0')}</span><strong>{x}</strong></div>
              ))}
            </div>
          </div>
          <div className="v-questions">
            {['Who is connected?', 'Where did it happen?', 'When did it happen?', 'Why does this matter?', 'What evidence supports it?'].map(q => <span key={q}>{q}</span>)}
          </div>
        </div>
      </section>

      <section className="v-section v-goals" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>03</span><span>DESIGN GOALS</span></div>
          <div className="v-goals-grid">
            {[
              ['01', 'Unify context', 'Bring fragmented investigative information into one workspace.'],
              ['02', 'Make relationships understandable', 'Help investigators explore entities, relationships, locations, timelines and patterns without losing context.'],
              ['03', 'Make AI reviewable', 'Present AI-assisted leads as explainable decision support rather than opaque scores.']
            ].map(([n,t,b]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{b}</p></article>)}
          </div>
          <div className="v-guardrail"><span>GUARDRAIL</span><p>The system assists with analysis; it does not determine guilt, culpability or final investigative action.</p></div>
        </div>
      </section>

      <section className="v-section v-workflow" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>04</span><span>THE INVESTIGATION WORKFLOW</span></div>
          <div className="v-lead-grid">
            <h2>From fragmented signals to traceable investigation support.</h2>
            <p>I designed the workflow around the way an investigation progresses: establish context first, explore relationships and signals next, then move into evidence-backed review before any human decision is made.</p>
          </div>
          <div className="v-workflow-rail">
            {workflow.map((step,i) => (
              <div className="v-workflow-step" key={step}><span>{String(i+1).padStart(2,'0')}</span><strong>{step}</strong>{i < workflow.length-1 && <i>↓</i>}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="v-section v-ia" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>05</span><span>INFORMATION ARCHITECTURE</span></div>
          <div className="v-lead-grid">
            <h2>One investigation workspace, multiple analytical lenses.</h2>
            <p>The architecture follows the investigator's mental workflow rather than mirroring an internal data structure. Analytical modules remain one click away through persistent navigation, while case, entity and lead context stays visible across the workspace.</p>
          </div>
          <div className="v-ia-diagram">
            <div className="v-ia-root">CRIMENET AI</div>
            <div className="v-ia-branch">
              {ia.map(([title,body],i) => (
                <div className={`v-ia-node ${i === 0 ? 'primary' : ''}`} key={title}>
                  <strong>{title}</strong><small>{body}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="v-section v-lenses" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>06</span><span>DESIGNING FOR COMPLEX DATA</span></div>
          <div className="v-lead-grid">
            <h2>One investigation needs more than one view.</h2>
            <p>No single visualization explains an investigation completely. Combining relationship, geographic and temporal context allows the investigator to understand the same case from three complementary perspectives.</p>
          </div>
          <div className="v-lens-grid">
            <article className="v-lens">
              <CaseStudyImage src={crimenetNetworkAnalysisShot} alt="CRIMENET AI network-analysis screen showing connected entities and relationship paths" className="cr-lens-shot" />
              <span>01 / GRAPH</span><h3>Who is connected?</h3><p>Shows entities and relationship paths.</p>
            </article>
            <article className="v-lens">
              <CaseStudyImage src={crimenetMapTimelineShot} alt="CRIMENET AI geographic and temporal analysis screen showing map context alongside case activity" className="cr-lens-shot" />
              <span>02 / MAP</span><h3>Where did it happen?</h3><p>Shows spatial overlap, shared locations and movement context.</p>
            </article>
            <article className="v-lens">
              <div className="v-lens-visual v-timeline"><i/><i/><i/><i/><span/><span/><span/></div>
              <span>03 / TIMELINE</span><h3>When did it happen?</h3><p>Shows chronology, sequences, bursts and temporal overlap.</p>
            </article>
          </div>
          <div className="v-artifact-note"><span>VIEW LENSES</span><p>The supplied prototype screenshots show network exploration and geographic / temporal context as real interface views. The timeline diagram remains a conceptual aid to explain the separate question it answers.</p></div>
        </div>
      </section>

      <section className="v-section v-uncertainty" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>07</span><span>DESIGNING FOR UNCERTAINTY</span></div>
          <div className="v-feature-grid">
            <div>
              <h2>Uncertainty should be visible, not hidden.</h2>
              <p>An apparent match is not automatically a confirmed identity. The experience keeps uncertain matches separate and gives the investigator enough context to review the relationship before accepting it.</p>
              <div className="v-resolution-flow"><span>AI suggests</span><b>→</b><strong>Investigator verifies</strong></div>
            </div>
            <div className="v-match-ui">
              <div className="v-match-head">ENTITY RESOLUTION</div>
              <div className="v-match-row active"><span>●</span><strong>Confirmed Match</strong><small>Reviewable identity context</small></div>
              <div className="v-match-row"><span>○</span><strong>Potential Match</strong><small>Requires investigator review</small></div>
              <div className="v-match-row"><span>×</span><strong>No Match</strong><small>Keep identities separate</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="v-section v-xai" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>08</span><span>MAKING AI EXPLAINABLE</span></div>
          <div className="v-xai-intro">
            <span className="v-mini-label">CORE UX DECISION</span>
            <h2>A lead is only useful when an investigator can understand why it exists.</h2>
            <p>Instead of presenting an opaque AI score, I designed the lead as a review task. The investigator can inspect the reasoning, challenge the evidence, understand uncertainty and decide whether the lead deserves further investigation.</p>
          </div>
          <div className="v-xai-board">
            <div className="v-xai-product-real"><CaseStudyImage src={crimenetLeadValidationShot} alt="CRIMENET AI investigative lead validation screen with evidence context and review controls" className="cr-lead-validation-shot" /></div>
            <div className="v-callouts">
              {['Lead', 'Relationship path', 'Supporting evidence', 'Contradicting evidence', 'Missing evidence', 'Provenance', 'Temporal / geographic context', 'Robustness'].map((x,i) => <div key={x}><span>{String(i+1).padStart(2,'0')}</span><strong>{x}</strong></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="v-section v-human" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>09</span><span>KEEPING HUMANS IN THE LOOP</span></div>
          <div className="v-human-grid">
            <h2>AI assists the investigation. It doesn't replace the investigator.</h2>
            <div className="v-human-flow">
              {['AI SIGNAL', 'INVESTIGATOR REVIEWS', 'EVIDENCE + CONTRADICTIONS', 'HUMAN VALIDATION', 'INVESTIGATIVE ACTION'].map((x,i) => <div key={x}><span>{String(i+1).padStart(2,'0')}</span><strong>{x}</strong>{i<4 && <b>↓</b>}</div>)}
            </div>
          </div>
          <p className="v-human-copy">The interface deliberately treats AI output as decision support. Uncertain identities remain reviewable, evidence remains inspectable, and the final investigative judgment remains with the human investigator.</p>
        </div>
      </section>

      <section className="v-section v-iteration" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>10</span><span>DESIGN ITERATION</span></div>
          <div className="v-lead-grid">
            <h2>From visualizing relationships to making them defensible.</h2>
            <p>The concept evolved from primarily visualizing relationships toward making those relationships defensible. The biggest refinement was not adding more data, but adding the context needed to challenge an AI-generated recommendation.</p>
          </div>
          <div className="v-evolution">
            <article><span>EARLIER DIRECTION</span><h3>Visualize relationships</h3><p>Primarily focused on making interconnected entities and signals discoverable.</p></article>
            <div className="v-evolution-arrow">→</div>
            <article><span>REFINED DIRECTION</span><h3>Make relationships defensible</h3><p>Added explainable lead reasoning, supporting / contradicting / missing evidence, entity-resolution uncertainty, source provenance, integrity and human validation.</p></article>
          </div>
          <div className="v-artifact-note"><span>ARTIFACT NOTE</span><p>No saved early wireframes or before/after screens were present in the supplied project files, so this section documents the design evolution without fabricating artifacts.</p></div>
        </div>
      </section>

      <section className="v-section v-walkthrough" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>11</span><span>FINAL PRODUCT WALKTHROUGH</span></div>
          <div className="v-walk-intro"><h2>One investigation, carried through multiple analytical surfaces.</h2><p>The key screens are shown alongside the design decisions they support above. This final view focuses on investigation replay: reviewing connected evidence in context rather than treating a lead as a standalone conclusion.</p></div>

          <article className="v-screen v-screen-large v-replay-screen">
            <div className="v-screen-copy"><span>FINAL WALKTHROUGH / INVESTIGATION REPLAY</span><h3>Return to the evidence and review it in context.</h3><p>The replay view brings network and geographic context into one review surface. It represents a prototype interaction for examining accumulated context, not a claim of production investigation or verified real-world outcomes.</p></div>
            <div className="v-screen-image"><CaseStudyImage src={crimenetInvestigationReplayShot} alt="CRIMENET AI investigation replay screen showing connected graph and map context in a review view" mode="scroll" className="cr-investigation-replay-shot" /></div>
          </article>
        </div>
      </section>

      <section className="v-section v-interactions" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>12</span><span>INTERACTION DESIGN</span></div>
          <div className="v-lead-grid"><h2>Complex workflows need equally clear interaction patterns.</h2><p>The interaction model is deliberately focused on a small number of high-value actions rather than decorative micro-interactions.</p></div>
          <div className="v-interaction-list">
            {interactions.map(([name,what,why],i) => <article key={name}><span>{String(i+1).padStart(2,'0')}</span><div><strong>{name}</strong><p>{what}</p></div><div><small>WHY IT MATTERS</small><p>{why}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="v-section v-system" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>13</span><span>VISUAL / UI SYSTEM</span></div>
          <div className="v-system-head"><h2>Consistency becomes an interaction aid when the interface is this dense.</h2><p>The product uses a compact visual language across navigation, panels, data states and review surfaces so the investigator can focus on the evidence rather than relearning the interface.</p></div>
          <div className="v-system-board">
            <div><span>TYPOGRAPHY</span><strong>Dense labels + clear hierarchy</strong><em>Command Center</em></div>
            <div><span>BUTTONS</span><button>Explore network</button><button className="secondary">New case</button></div>
            <div><span>BADGES</span><b className="badge">ONGOING</b><b className="badge blue">7 LEADS</b></div>
            <div><span>ENTITY INDICATORS</span><i className="entity-dot"/> <strong>Active entity</strong></div>
            <div><span>TABLES / PANELS</span><div className="mini-table"><i/><i/><i/></div></div>
            <div><span>LEAD STATES</span><b className="state">REVIEW</b><b className="state muted">UNRESOLVED</b></div>
          </div>
        </div>
      </section>

      <section className="v-section v-outcome" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>14</span><span>OUTCOME</span></div>
          <div className="v-outcome-grid">
            <h2>A connected investigation workspace instead of a collection of dashboards.</h2>
            <div><p>CRIMENET AI resulted in a high-fidelity interactive investigation-support prototype that connects multi-source case context, entity exploration, relationship analysis, geographic and temporal views, evidence-backed leads, reporting, integrity verification and auditability within one workflow.</p><p className="v-limitation"><strong>LIMITATION</strong>The prototype uses synthetic data and a controlled demonstration model. No real-world policing outcome, usability metric or production deployment claim is being made.</p></div>
          </div>
        </div>
      </section>

      <section className="v-section v-reflection" data-reveal>
        <div className="container">
          <div className="v-section-head"><span>15</span><span>REFLECTION</span></div>
          <div className="v-reflection-grid">
            <div><span>WHAT I LEARNED</span><h2>Designing complex investigative software is less about fitting more data on screen and more about controlling cognitive load, preserving context and making analytical reasoning visible.</h2></div>
            <div><span>WHAT I WOULD IMPROVE IN V2</span><p>I would validate the information architecture and investigative lead workflow with real domain stakeholders, test search and filtering with realistic tasks, improve accessibility and keyboard navigation, and replace the controlled demonstration model with secure production-grade services only after the UX has been validated.</p></div>
          </div>
        </div>
      </section>

      <section className="case-end container" data-reveal>
        <div><div className="eyebrow"><span className="dot" /> LIVE PROTOTYPE</div><h2>Explore CRIMENET AI in the browser.</h2></div>
        <div className="v-final-actions">
          <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Explore the prototype <span>↗</span></a>
          <Link className="button button-secondary" to="/work/trak-twin">Next case study <span>→</span></Link>
        </div>
      </section>
    </div>
  );
}

function TrakTwinCaseStudy({ project }) {
  useReveal();

  const goals = [
    ['01', 'Relevant compatibility', 'Match people using travel-specific signals rather than generic popularity.'],
    ['02', 'Trust before commitment', 'Give users enough context to evaluate a companion before shared planning.'],
    ['03', 'User autonomy', 'Let people control what they share, who they contact and when they commit.'],
  ];

  const journey = [
    ['01', 'DISCOVER', 'Explore destinations and understand the product.'],
    ['02', 'PERSONALISE', 'Provide destination, language, travel style, budget and interests.'],
    ['03', 'MATCH', 'Review potential companions and understand compatibility.'],
    ['04', 'CONNECT', 'Start a conversation before committing.'],
    ['05', 'PLAN TOGETHER', 'Coordinate a shared itinerary and trip details.'],
    ['06', 'TRAVEL SAFELY', 'Keep emergency contacts, location sharing, SOS and support accessible.'],
    ['07', 'REFLECT', 'Submit post-trip feedback.'],
  ];

  const publicIA = ['Discover', 'How it works', 'Community', 'Safety', 'Blog'];
  const appIA = ['Overview', 'Matches', 'Trips', 'Messages', 'Safety', 'Settings'];
  const matchSignals = ['Destination', 'Trip context', 'Location', 'Travel style', 'Languages', 'Shared interests', 'Profile information'];
  const interactions = [
    ['01', 'Match card → profile detail', 'Move from scan-level compatibility to the fuller context needed for a decision.'],
    ['02', 'Match → conversation', 'Create a low-commitment bridge between finding a person and planning a trip.'],
    ['03', 'Conversation → shared planning', 'Turn a promising connection into an editable, collaborative travel plan.'],
    ['04', 'Shared trip → safety tools', 'Keep safety actions available at the point where travel risk becomes more relevant.'],
    ['05', 'Trip completion → feedback', 'Close the journey with reflection rather than ending at the itinerary.'],
  ];

  return (
    <div className="case-study page-top case-cyan case-trak-twin">
      <section className="case-hero container" data-reveal>
        <div className="case-topline">
          <span className="eyebrow"><span className="dot" /> PROJECT 03 · PERSONAL / CONCEPT PROJECT</span>
          <Link className="case-back" to="/work">← All work</Link>
        </div>
        <div className="case-title-wrap">
          <div>
            <span className="case-kicker">TRAVEL PRODUCT</span>
            <h1>TRAK TWIN</h1>
            <p>A product experience that helps solo travellers move from destination discovery to compatibility, trust, shared planning and safer travel.</p>
          </div>
          <div className="case-facts">
            <div><span>ROLE</span><strong>UI/UX Design</strong></div>
            <div><span>PROJECT</span><strong>Personal / Concept UI/UX Project</strong></div>
            <div><span>TYPE</span><strong>High-fidelity interactive prototype</strong></div>
            <div><span>FOCUS</span><strong>IA · Interaction · Matching · Safety</strong></div>
            <div><span>LINK</span><a href={project.live} target="_blank" rel="noreferrer">Open live product ↗</a></div>
          </div>
        </div>
      </section>

      <section className="case-image-wrap container" data-reveal>
        <div className="case-image-ambient" />
        <div className="case-image">
          <CaseStudyImage src={trakTwinHomepageShot} alt="TRAK TWIN homepage showing destination discovery and the travel-companion proposition" loading="eager" className="tt-homepage-shot" />
          <div className="case-image-caption"><span>FINAL INTERFACE / HOMEPAGE</span><span>TRAK-TWIN.VERCEL.APP</span></div>
        </div>
      </section>

      <section className="tt-section" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>01</span><div>THE PROBLEM</div></div>
          <div className="tt-lead-grid">
            <h2>Solo travel offers freedom, but finding the right companion is uncertain.</h2>
            <div><p>Solo travellers may want companionship for part of a journey but struggle to find someone whose destination, pace, interests, budget, language and expectations align.</p><p>TRAK TWIN brings matching, conversation, planning and safety into one continuous journey.</p></div>
          </div>
          <div className="tt-three-up">
            {[
              ['01','COMPATIBILITY','A shared interest does not necessarily mean a good travel fit. Pace, budget, planning style and social preferences can still diverge.'],
              ['02','TRUST','Travelling with a stranger requires more confidence than a normal online social interaction.'],
              ['03','COMMITMENT','Users should be able to explore a match and build trust before committing to a shared trip.']
            ].map(([n,t,b]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{b}</p></article>)}
          </div>
        </div>
      </section>

      <section className="tt-section" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>02</span><div>WHO IS IT FOR?</div></div>
          <div className="tt-audience-grid">
            <div><span className="tt-mini-label">PRIMARY USER</span><h2>Designed for solo travellers looking for the right kind of company.</h2><p>Someone seeking a compatible companion for all or part of a trip, while retaining control over when and how the relationship develops.</p></div>
            <div className="tt-question-board">
              <span className="tt-mini-label">BEFORE CHOOSING SOMEONE</span>
              {['Destination','Trip timing / intent','Travel style','Budget','Languages','Interests','Profile context','Compatibility reasons'].map((x,i)=><div key={x}><b>{String(i+1).padStart(2,'0')}</b><strong>{x}</strong></div>)}
            </div>
          </div>
          <div className="tt-goal-strip"><span>USER PATH</span><strong>Choose a destination → create a travel profile → review compatible people → understand why they match → start a conversation → plan together → stay safe</strong></div>
        </div>
      </section>

      <section className="tt-section tt-goals" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>03</span><div>DESIGN GOALS</div></div>
          <div className="tt-goal-grid">{goals.map(([n,t,b])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{b}</p></article>)}</div>
          <div className="tt-guardrail"><span>PRODUCT GUARDRAIL</span><strong>The system assists the decision without forcing users to accept matches, share unnecessary information, share location or commit before they are comfortable.</strong></div>
        </div>
      </section>

      <section className="tt-section" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>04</span><div>THE CORE JOURNEY</div></div>
          <div className="tt-journey-rail">{journey.map(([n,t,b],i)=><div className="tt-journey-step" key={n}><span>{n}</span><strong>{t}</strong><p>{b}</p>{i<journey.length-1 && <i>↓</i>}</div>)}</div>
          <div className="tt-concept-flow"><span>DISCOVER</span><b>→</b><span>COMPATIBILITY</span><b>→</b><span>TRUST</span><b>→</b><span>COORDINATION</span><b>→</b><span>SAFETY</span><b>→</b><span>REFLECTION</span></div>
          <p className="tt-section-note">Matching is not the end of the product experience. The design treats compatibility, trust, coordination and safety as connected stages of the same travel journey.</p>
        </div>
      </section>

      <section className="tt-section tt-ia" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>05</span><div>INFORMATION ARCHITECTURE</div></div>
          <div className="tt-ia-intro"><h2>Two layers, two user intents.</h2><p>The public experience answers pre-commitment questions; the authenticated experience focuses on operational tasks once a traveller has an active profile.</p></div>
          <div className="tt-ia-map">
            <div className="tt-ia-layer"><div className="tt-ia-label">PUBLIC EXPERIENCE</div><div className="tt-ia-nodes">{publicIA.map(x=><span key={x}>{x}</span>)}</div><p>“What is this?” · “How does it work?” · “Can I trust it?” · “What do other travellers experience?”</p></div>
            <div className="tt-ia-bridge">↓</div>
            <div className="tt-ia-layer dark"><div className="tt-ia-label">AUTHENTICATED EXPERIENCE</div><div className="tt-ia-nodes">{appIA.map(x=><span key={x}>{x}</span>)}</div><p>Operational tasks after the user has an active travel profile: matches, trips, messages, safety and settings.</p></div>
          </div>
        </div>
      </section>

      <section className="tt-section tt-match" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>06</span><div>DESIGNING THE MATCH</div></div>
          <div className="tt-match-grid">
            <div><h2>A compatibility score is useful only when users understand why it exists.</h2><p>A percentage provides a fast comparison signal when scanning potential companions, but a percentage alone feels arbitrary. The interface therefore pairs the score with human-readable reasons.</p></div>
            <div className="tt-match-model"><div className="tt-score">96% <small>COMPATIBLE</small></div><div className="tt-match-reasons">{['Shared destination','Similar travel style','Language fit','Shared interests'].map(x=><span key={x}>✓ {x}</span>)}</div></div>
          </div>
          <div className="tt-signal-board"><span className="tt-mini-label">MATCH CONTEXT</span>{matchSignals.map(x=><div key={x}><strong>{x}</strong><span>used as contextual evidence</span></div>)}</div>
          <CaseStudyImage src={trakTwinMatchResultsShot} alt="TRAK TWIN match-results interface showing potential travel companions and compatibility context" className="tt-match-results-shot" />
          <div className="tt-principle"><span>DESIGN PRINCIPLE</span><strong>EXPLAIN THE MATCH. <em>DON’T JUST SCORE IT.</em></strong><p>The current frontend represents AI-assisted matching as a product flow; the percentage is not presented as a validated real-world AI model.</p></div>
        </div>
      </section>

      <section className="tt-section" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>07</span><div>PROGRESSIVE ONBOARDING</div></div>
          <div className="tt-onboard-grid">
            <div><h2>Profile creation should not feel like a form.</h2><p>The profile experience is divided into stages so the traveller is not confronted with one long block of inputs. Each stage collects signals that later support matching.</p></div>
            <div className="tt-steps-visual">
              {[['01','BASIC PROFILE / DESTINATION'],['02','LANGUAGES / TRAVEL STYLE'],['03','BUDGET / INTERESTS / PREFERENCES']].map(([n,t])=><div key={n}><span>{n}</span><strong>{t}</strong><i>→</i></div>)}
            </div>
          </div>
          <CaseStudyImage src={trakTwinOnboardingShot} alt="TRAK TWIN onboarding form collecting basic travel and companion preferences" className="tt-onboarding-shot" />
          <div className="tt-behaviour-row"><span>VISIBLE PROGRESS</span><span>LIMITED REQUESTED SIGNALS</span><span>EDITABLE INPUTS</span><span>SAVE / EXIT</span><span>PRIVACY REASSURANCE</span></div>
        </div>
      </section>

      <section className="tt-section tt-trust" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>08</span><div>TRUST BEFORE COMMITMENT</div></div>
          <div className="tt-trust-head"><h2>The match is only the beginning.</h2><p>The product intentionally places conversation before shared planning. Users can evaluate compatibility and comfort before becoming committed to a shared itinerary.</p></div>
          <div className="tt-trust-flow">{['MATCH','VIEW PROFILE','UNDERSTAND COMPATIBILITY','START CONVERSATION','BUILD TRUST','PLAN TOGETHER'].map((x,i)=><div key={x}><span>{String(i+1).padStart(2,'0')}</span><strong>{x}</strong>{i<5 && <i>→</i>}</div>)}</div>
          <CaseStudyImage src={trakTwinMatchProfileShot} alt="TRAK TWIN companion profile showing travel preferences and profile context" className="tt-match-profile-shot" />
          <div className="tt-evidence-note"><span>UI EVIDENCE</span><strong>Match → profile → conversation → shared planning</strong><p>The profile screen gives travellers a fuller view of a potential companion before moving toward conversation or shared planning.</p></div>
        </div>
      </section>

      <section className="tt-section tt-safety" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>09</span><div>SAFETY AS A PERSISTENT LAYER</div></div>
          <div className="tt-safety-grid"><div><h2>Safety belongs inside the journey, not behind a support page.</h2><p>The risk context begins during matching, planning and travel, so safety remains accessible from the dashboard / trip experience rather than being isolated in a separate destination.</p></div><div className="tt-safety-stack">{['Emergency Contacts','Location Sharing','SOS','Reporting / Support','Privacy Controls','Verification cues'].map(x=><div key={x}><span>+</span><strong>{x}</strong><small>Prototype concept</small></div>)}</div></div>
          <CaseStudyImage src={trakTwinSafetyShot} alt="TRAK TWIN safety centre prototype showing safety and travel-support content" mode="scroll" className="tt-safety-shot" />
          <div className="tt-safety-principles"><span>SAFETY</span><b>+</b><span>PRIVACY</span><b>+</b><span>USER CONTROL</span></div>
          <p className="tt-disclaimer">These are prototype concepts. The case study does not claim integration with real emergency services or real-time location.</p>
        </div>
      </section>

      <section className="tt-section tt-final-product" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>10</span><div>FINAL PRODUCT</div></div>
          <div className="tt-walk-intro"><h2>A connected journey from discovery to reflection.</h2><p>The product screens are placed beside the relevant matching, onboarding, trust and safety decisions above. This section follows the remaining documented journey without duplicating screenshots or implying that the missing shared-trip capture was supplied.</p></div>
          <div className="tt-screen-index">
            {[
              ['02','ONBOARDING','Three-stage profile creation for destination, travel style, languages, budget and interests.'],
              ['03','MATCH RESULTS','Compatibility cards expose the comparison signal and the context behind it.'],
              ['04','MATCH DETAIL / PROFILE','A deeper view for trust, context and compatibility evaluation.'],
              ['05','DASHBOARD','Operational hub for Matches, Trips, Messages, Safety and Settings.'],
              ['06','SHARED TRIP','Collaborative itinerary and planning interaction.'],
              ['07','SAFETY CENTER','Emergency and privacy controls kept close to the travel journey.'],
              ['08','FEEDBACK','Post-trip reflection closes the journey.']
            ].map(([n,t,d])=><article key={n}><span>{n}</span><div><strong>{t}</strong><p>{d}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="tt-section" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>11</span><div>INTERACTION DESIGN</div></div>
          <div className="tt-interactions">{interactions.map(([n,t,b])=><article key={n}><span>{n}</span><div><h3>{t}</h3><p>{b}</p></div></article>)}</div>
          <div className="tt-secondary-interactions"><span>EDITABLE ONBOARDING</span><span>MATCH ACTIONS</span><span>DASHBOARD TABS</span><span>ITINERARY INTERACTION</span><span>SAFETY ACTIONS</span></div>
        </div>
      </section>

      <section className="tt-section tt-system" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>12</span><div>VISUAL SYSTEM</div></div>
          <div className="tt-system-head"><h2>Consistency matters when the product crosses discovery, matching, planning and safety.</h2><p>The visual system keeps the product recognisable across its different states without introducing a separate case-study identity.</p></div>
          <div className="tt-system-board">
            <div><span>TYPE</span><strong>Large editorial headlines + clear UI labels</strong></div>
            <div><span>COLOR</span><strong>Teal / cyan accent against restrained light surfaces</strong></div>
            <div><span>BUTTONS</span><strong>Primary actions with strong hierarchy</strong></div>
            <div><span>MATCH CARDS</span><strong>Compatibility + contextual reasons</strong></div>
            <div><span>BADGES</span><strong>Status and fit signals</strong></div>
            <div><span>NAVIGATION</span><strong>Public discovery + authenticated task model</strong></div>
            <div><span>TRIP CARDS</span><strong>Destination + shared-plan context</strong></div>
            <div><span>SAFETY</span><strong>High-priority actions kept visible</strong></div>
            <div><span>CTA PATTERNS</span><strong>Clear next-step actions across stages</strong></div>
          </div>
        </div>
      </section>

      <section className="tt-section tt-outcome" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>13</span><div>OUTCOME</div></div>
          <div className="tt-outcome-grid"><h2>A travel-companion experience built around compatibility, trust and control.</h2><div><p>TRAK TWIN resulted in a high-fidelity interactive prototype that connects destination discovery, profile personalisation, companion matching, conversation, shared trip planning, safety and post-trip reflection into one continuous experience.</p><p className="tt-limit">The current version is a frontend prototype. Authentication, live messaging, AI inference, bookings, maps, payments, notifications and real-time location remain future integrations.</p></div></div>
        </div>
      </section>

      <section className="tt-section tt-reflection" data-reveal>
        <div className="container">
          <div className="tt-section-head"><span>14</span><div>REFLECTION</div></div>
          <div className="tt-reflection-grid"><div><span>WHAT I LEARNED</span><h2>Matching alone is not the product. Trust and coordination are part of the same UX.</h2><p>Compatibility needs context. Trust must be designed before commitment. Onboarding has to balance personalisation with effort. Safety should remain accessible during travel, and user autonomy must remain intact throughout the journey.</p></div><div><span>WHAT I WOULD IMPROVE IN V2</span><ul><li>Validate the matching model with real travellers.</li><li>Test onboarding burden.</li><li>Test what information users need on match cards.</li><li>Test trust and safety expectations.</li><li>Validate shared-planning behaviour.</li><li>Connect real services only after UX validation.</li></ul></div></div>
        </div>
      </section>

      <section className="tt-section tt-cta" data-reveal>
        <div className="container"><div className="tt-cta-inner"><div><span className="eyebrow"><span className="dot" /> NEXT</span><h2>Explore the prototype, then see how the next product problem was approached.</h2></div><div className="tt-cta-actions"><a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Explore the prototype <span>↗</span></a><Link className="button button-secondary" to="/work/vidhinaad">Next case study <span>→</span></Link></div></div></div>
      </section>
    </div>
  );
}

function DecisionRow({ index, title, body }) {
  const [open, setOpen] = React.useState(false);
  return (
    <button className={`decision-row ${open ? 'open' : ''}`} onClick={() => setOpen(v => !v)}>
      <span className="decision-index">{String(index).padStart(2, '0')}</span>
      <span className="decision-title">{title}</span>
      <span className="decision-toggle">{open ? '−' : '+'}</span>
      <span className="decision-body">{body}</span>
    </button>
  );
}

function CaseSection({ title, index, children }) {
  return (
    <section className="case-section case-text-section" data-reveal>
      <div className="container case-text-grid">
        <div className="case-section-top">
          <span>{index}</span>
          <div className="case-section-label">{title.toUpperCase()}</div>
        </div>
        <div className="case-section-body">{children}</div>
      </div>
    </section>
  );
}

function About() {
  useReveal();

  return (
    <div className="page container page-top about-page">
      <section className="about-intro" data-reveal>
        <div className="about-intro-copy">
          <div className="eyebrow"><span className="dot" /> ABOUT</div>
          <h1>I’m Lakshay.<br /><span>A UI/UX designer.</span></h1>
          <p className="about-intro-line">I turn <em>complex information</em> into clear, usable interfaces.</p>
          <p className="about-intro-body">I like figuring out what should be on a screen before deciding how that screen should look. My work sits across information architecture, interaction design and visual systems, with a frontend background that keeps the final experience practical to build and responsive to use.</p>
        </div>

        <div className="about-character-stage" data-reveal>
          <img className="about-character" src={aboutCharacter} alt="Illustration of Lakshay working on a laptop" />
        </div>
      </section>

      <div className="about-story" data-reveal>
        <div className="story-lead">Good interfaces make the next step feel natural.</div>
        <div className="story-body">
          <p>I care about making information understandable before making it decorative. That usually starts with structure: what belongs together, what deserves attention, and what the user needs next.</p>
          <p>My frontend background adds an implementation-aware perspective. I think about components, responsive behaviour and the practical details that make a design survive beyond the static screen.</p>
        </div>
      </div>

      <div className="about-toolkit" data-reveal>
        <div className="toolkit-heading">
          <div className="eyebrow"><span className="dot" /> TOOLKIT</div>
          <p>The things I use to take an idea from structure to screen.</p>
        </div>
        <div className="toolkit-grid">
          <div className="toolkit-card"><span>UX</span><strong>User flows</strong><strong>Information architecture</strong><strong>Wireframing</strong><strong>Interaction design</strong></div>
          <div className="toolkit-card"><span>UI</span><strong>Visual hierarchy</strong><strong>Typography</strong><strong>Responsive design</strong><strong>Component-based design</strong></div>
          <div className="toolkit-card"><span>TOOLS</span><strong>Figma</strong><strong>Framer</strong><strong>React</strong><strong>Tailwind</strong><strong>WordPress</strong></div>
        </div>
      </div>

      <div className="about-details" data-reveal>
        <div><span>BASED IN</span><strong>Jaipur, India</strong></div>
        <div><span>EDUCATION</span><strong>B.Tech · Computer Science & Engineering</strong></div>
        <div><span>WHAT I ENJOY</span><strong>Products with complex information, meaningful interactions and room for visual craft.</strong></div>
        <div><span>WORKING STYLE</span><strong>Curious, structured, implementation-aware.</strong></div>
      </div>

      <section className="about-resume-cta" data-reveal>
        <div>
          <div className="eyebrow"><span className="dot" /> RESUME</div>
          <h2>Want the condensed version?</h2>
          <p>My experience, selected work, skills and education are available in my resume.</p>
        </div>
        <div className="about-resume-actions">
          <a className="button button-primary" href={resumePdf} target="_blank" rel="noopener noreferrer">View resume <span>↗</span></a>
          <a className="text-link" href={resumePdf} download="Lakshay-Pareek-UIUX-Resume.pdf">Download PDF <span>↓</span></a>
        </div>
      </section>
    </div>
  );
}
function Contact() {
  useReveal();

  return (
    <div className="page container page-top contact-page">
      <section className="contact-hero">
        <div className="contact-copy" data-reveal>
          <div className="eyebrow"><span className="dot" /> CONTACT</div>
          <h1>Have a product that needs more <em>clarity?</em></h1>
          <p className="contact-intro">
            I’m open to UI/UX roles, product design work, and thoughtful collaboration where design can make complex things clearer.
          </p>
        </div>

        <div className="contact-visual" data-reveal>
          <div className="contact-visual-note">
            <span>GOOD DESIGN</span>
            <strong>BETTER<br />CONVERSATIONS.</strong>
          </div>
          <img
            className="contact-character"
            src="/src/assets/download.png"
            alt="Illustration of Lakshay working on a laptop"
          />
          <div className="contact-visual-tag">LET’S TALK ↗</div>
        </div>
      </section>

      <section className="contact-details-block" data-reveal>
        <div className="contact-grid">
          <a
            className="contact-card pointer-card"
            href="mailto:lakshaypareek1805@gmail.com"
            aria-label="Email Lakshay Pareek"
          >
            <span>01 · EMAIL</span>
            <strong>lakshaypareek1805@gmail.com</strong>
            <b>↗</b>
          </a>

          <a
            className="contact-card pointer-card"
            href="https://www.linkedin.com/in/lakshaypareek/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Lakshay Pareek on LinkedIn"
          >
            <span>02 · LINKEDIN</span>
            <strong>linkedin.com/in/lakshaypareek/</strong>
            <b>↗</b>
          </a>

          <a
            className="contact-card pointer-card"
            href="https://github.com/Lakshay1081"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Lakshay Pareek on GitHub"
          >
            <span>03 · GITHUB</span>
            <strong>github.com/Lakshay1081</strong>
            <b>↗</b>
          </a>
        </div>

        <div className="contact-note">
          <div>
            <span>BASED IN</span>
            <strong>Jaipur, India</strong>
          </div>
          <div>
            <span>OPEN TO</span>
            <strong>UI/UX opportunities</strong>
          </div>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/vidhinaad" element={<ProjectPage project={projects.vidhinaad} />} />
          <Route path="/work/crimenet" element={<ProjectPage project={projects.crimenet} />} />
          <Route path="/work/trak-twin" element={<ProjectPage project={projects.trakTwin} />} />
          <Route path="/work/artist-portfolio" element={<ProjectPage project={artistPortfolio} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
