
import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation
} from 'react-router-dom';
import './styles.css';
import {resumePdf, projects, projectList, projectDetails} from './project-data.js';
import {useReveal} from './shared.jsx';
import vidhinaad from './assets/vidhinaad.webp';
import crimenet from './assets/crimenet-ai.webp';
import trakTwin from './assets/trak-twin.webp';
import aboutCharacter from './assets/about-character.webp';
import contactCharacter from './assets/download.webp';
import vidhinaadHomeDesktopShot from './assets/case-study-screenshots/vidhinaad-home-desktop.webp';
import crimenetCommandCenterShot from './assets/case-study-screenshots/crimenet-command-center.webp';
import trakTwinHomepageShot from './assets/case-study-screenshots/trak-twin-homepage.webp';
const ProjectPage = React.lazy(() => import('./CaseStudies.jsx'));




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
  const lastPath = React.useRef(location.pathname);
  useScrollProgress();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setMenuOpen(false);
    const selected = projectList.find(p => location.pathname === `/work/${p.slug}`);
    const page = selected?.title || ({'/work':'Selected Work','/about':'About','/contact':'Contact','/':'UI/UX Designer'}[location.pathname] || 'Page not found');
    document.title = `Lakshay Pareek — ${page}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', selected?.summary || 'UI/UX designer with a frontend background. Explore client work, product design case studies and interactive UX experiments.');
    if (lastPath.current !== location.pathname && !location.hash) {
      wasMenuOpenRef.current = false;
      window.requestAnimationFrame(() => document.getElementById('main-content')?.focus({preventScroll:true}));
    }
    lastPath.current = location.pathname;
  }, [location.pathname]);

  // Links to homepage sections are also available from inner routes.
  // Wait until the destination route has rendered before scrolling to its anchor.
  React.useEffect(() => {
    if (!location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      let targetId; try { targetId = decodeURIComponent(location.hash.slice(1)); } catch { return; }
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
      const firstLink = menuRef.current?.querySelector('button, .mobile-menu-link');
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

  React.useEffect(() => {
    const onResize = () => { if (window.innerWidth > 900 && menuOpen) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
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
      <a className="skip-link" href="#main-content" inert={menuOpen || undefined}>Skip to main content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header" inert={menuOpen || undefined}>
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
        role={menuOpen ? "dialog" : undefined}
        aria-modal={menuOpen || undefined}
        aria-label="Navigation menu"
        inert={!menuOpen || undefined}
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
        tabIndex={-1}
        aria-hidden="true"
        onClick={closeMenu}
      />

      <main id="main-content" tabIndex={-1} inert={menuOpen || undefined}>{children}</main>

      <footer inert={menuOpen || undefined} className={`site-footer${location.pathname === '/contact' ? ' contact-site-footer' : ''}`}>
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
    description: 'Discover my approach to structuring information, interaction design and implementation.',
    action: 'MY DESIGN APPROACH',
    to: '/about'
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
        <div className="mode-panel-heading-title"><span aria-hidden="true">✳</span><h2 id="mode-panel-title">EXPLORE MY APPROACH</h2></div>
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
            <span className="mode-card-bottom"><span className="mode-card-label">{mode.id === 'build' ? 'SELECTED WORK' : mode.id === 'feel' ? 'INTERACTIONS' : 'DESIGN APPROACH'}</span><span className="mode-card-arrow" aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>

      <div className="mode-panel-bottom">
        <div className="mode-detail" id="mode-detail" aria-live="polite" aria-atomic="true">
          <span className="mode-detail-kicker">NOW SELECTED / {activeMode.title}</span>
          <p>{activeMode.description}</p>
          <Link className="mode-action" to={activeMode.to}>{activeMode.action}<span aria-hidden="true">↗</span></Link>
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

            <p className="hero-sub">I’m Lakshay Pareek, a UI/UX designer with a frontend background. I design clear, responsive digital experiences across client websites and product concepts.</p>

            <div className="hero-actions">
              <Link className="button hero-primary-button magnetic" to="/#selected-work">
                <span>VIEW CASE STUDIES</span><b aria-hidden="true">↗</b>
              </Link>
              <a className="hero-secondary-link" href={resumePdf} target="_blank" rel="noopener noreferrer">VIEW RESUME <span aria-hidden="true">↗</span></a>
            </div>

            <div className="hero-meta">
              <div>
                <span className="meta-label">CURRENT FOCUS</span>
                <strong>Information architecture · Interaction · UI</strong>
              </div>
              <div>
                <span className="meta-label">AVAILABILITY</span>
                <strong>Open to UI/UX internships</strong>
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
  const [visited, setVisited] = React.useState([]);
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
    '--uxp-title-size': `${18 + hierarchy * 0.13}px`,
    '--uxp-title-weight': hierarchy > 70 ? 760 : hierarchy < 34 ? 570 : 650,
    '--uxp-primary-opacity': `${0.78 + hierarchy * 0.0022}`,
    '--uxp-primary-scale': `${0.97 + hierarchy * 0.0003}`,
    '--uxp-hierarchy-value': hierarchy / 100
  };

  const updateField = (field, value) => {
    setFormValues(previous => ({ ...previous, [field]: value }));
    if (field === 'projectName') setVisited(v => v.filter(x => x !== 'basics'));
    if (field === 'owner') setVisited(v => v.filter(x => x !== 'team'));
    if (formStatus.type !== 'idle') setFormStatus({ type: 'idle', message: '' });
  };

  const chooseStep = id => {
    if (!visibleSteps.some(step => step.id === id)) return;
    const targetIndex = visibleSteps.findIndex(step => step.id === id);
    const invalid = visibleSteps.slice(0, targetIndex).find(step => (step.id === 'basics' && !formValues.projectName.trim()) || (step.id === 'team' && !formValues.owner.trim()));
    if (invalid) {
      setCurrentStep(invalid.id);
      setFormStatus({type:'error', message: invalid.id === 'basics' ? 'Add a project name before continuing.' : 'Add an owner before continuing.'});
      return;
    }
    setVisited(v => [...new Set([...v, ...visibleSteps.slice(0, targetIndex).map(step => step.id)])]);
    setCurrentStep(id);
    setFormStatus({ type: 'idle', message: '' });
  };

  const handleFlowChange = nextValue => {
    setFlowEnabled(nextValue);
    if (nextValue && currentStep === 'optional') setCurrentStep(formValues.projectName.trim() ? 'team' : 'basics');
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
      chooseStep(nextStepInfo.id);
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
    setVisited([]);
    setCurrentStep('basics');
    setFormStatus({ type: 'idle', message: '' });
    setLastChanged('flow');
    setSearchQuery('');
  };

  const startEmpty = () => {
    setFormValues({projectName:'', owner:'', dueDate:'', priority:'Medium', details:''});
    setVisited([]); setCurrentStep('basics'); setFormStatus({type:'idle',message:''});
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
            <p>Try changing hierarchy, flow or feedback, then complete a sample project form. Start empty to explore required-field validation.</p>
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
                <label className="uxp-search"><span aria-hidden="true">⌕</span><input type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} aria-label="Search workspace navigation" placeholder="Search navigation…" /></label>
                <div className="uxp-profile"><span className="uxp-profile-avatar">LP</span><span>Lakshay Pareek</span><b aria-hidden="true">⌄</b></div>
              </div>

              <div className="uxp-app-shell">
                <aside className="uxp-app-sidebar" aria-label="Illustrative workspace navigation (not interactive)">
                  <small className="uxp-demo-label">DEMO NAVIGATION</small>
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
                      const isComplete = visited.includes(step.id) && (step.id !== 'basics' || !!formValues.projectName.trim()) && (step.id !== 'team' || !!formValues.owner.trim());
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
                    {!formStatus.message && feedbackEnabled && <div className="uxp-form-status is-guidance" role="status"><span aria-hidden="true">i</span><p>{currentStep === 'review' ? 'Review your details before completing the demo.' : currentStep === 'basics' && !formValues.projectName.trim() ? 'Add a project name to continue.' : currentStep === 'team' && !formValues.owner.trim() ? 'Add an owner to continue.' : 'You can change these details later.'}</p></div>}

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
            <button type="button" className="uxp-reset-button uxp-empty-button" onClick={startEmpty}>START EMPTY</button><button type="button" className="uxp-reset-button" onClick={resetExperiment}><span aria-hidden="true">↻</span> RESET EXPERIMENT</button>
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


  return (
    <section className="work-featured container sw-explorer" id="selected-work" aria-labelledby="selected-work-heading">
      <div className="sw-topline" data-reveal>
        <span className="sw-square" aria-hidden="true" />
        <span className="sw-topline-label">SELECTED WORK / PROJECT EXPLORER</span>
        <span className="sw-topline-rule" aria-hidden="true" />
        <span className="sw-topline-count">{String(projectList.length).padStart(2, '0')} PROJECTS · SELECT TO EXPLORE</span>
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
          <p>Client work and product concepts — with the decisions, evidence and constraints behind each interface.</p>
          <span className="sw-aside-rule" aria-hidden="true" />
          <span className="sw-aside-label">UI/UX · PRODUCT · CREATIVE</span>
        </aside>
      </div>

      <div className="sw-explorer-layout" data-reveal>
        <div className="sw-selector-column">
          <div className="sw-selector-list" role="group" aria-label="Select a project to preview">
            {projectList.map((item, index) => (
              <div key={item.slug} className="sw-project-entry">
              <button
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
                    <small>{projectDetails[item.slug].type}</small>
                  </span>
                  <img className="sw-card-thumbnail" src={item.image} alt="" loading="lazy" decoding="async" />
                </span>
              </button>
              <Link className="sw-direct-link" to={`/work/${item.slug}`}>Read {item.title} case study <span aria-hidden="true">↗</span></Link>
              </div>
            ))}
          </div>

          <Link className="sw-all-work" to="/work">View all {projectList.length} projects ↗</Link>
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

                </div>
              </div>

              <div className="sw-project-meta">
                <div className="sw-meta-field">
                  <span>ROLE</span>
                  <strong>{project.role || 'UI/UX Design'}</strong>
                </div>
                <div className="sw-meta-field">
                  <span>PROJECT TYPE</span>
                  <strong>{projectDetails[project.slug].type}</strong>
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
        <div className="feature-index">{project.number} / {String(projectList.length).padStart(2, '0')}</div>
        <div className="feature-text">
          <span className="feature-kicker">{projectDetails[project.slug].type} · {project.role}</span>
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
        <p>Three projects across professional services, complex intelligence and travel products.</p>
      </div>

      <div className="work-archive">
        {projectList.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </div>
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
          <p>My computer science background helps me connect design decisions to implementation. Working on a legal-service website taught me to balance content, trust and responsive layouts; my drawing practice has also shaped my attention to composition, detail and visual rhythm.</p>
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
  const [copyStatus, setCopyStatus] = React.useState('');
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('lakshaypareek1805@gmail.com'); setCopyStatus('Email copied.'); }
    catch { setCopyStatus('Copy is unavailable. Select the email address above or use the email link.'); }
  };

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
            src={contactCharacter}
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

        <div className="contact-extra-actions"><button className="button button-outline" type="button" onClick={copyEmail}>Copy email</button><a className="button button-primary" href={resumePdf} target="_blank" rel="noopener noreferrer">View resume ↗</a><span role="status">{copyStatus}</span></div>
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
        <React.Suspense fallback={<div className="container page-top" role="status">Loading case study…</div>}><Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/vidhinaad" element={<ProjectPage key={projects.vidhinaad.slug} project={projects.vidhinaad} />} />
          <Route path="/work/crimenet" element={<ProjectPage key={projects.crimenet.slug} project={projects.crimenet} />} />
          <Route path="/work/trak-twin" element={<ProjectPage key={projects.trakTwin.slug} project={projects.trakTwin} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<section className="page container page-top"><h1>Page not found.</h1><p>That page may have moved. Explore my selected projects instead.</p><Link className="button button-primary" to="/work">View selected work ↗</Link></section>} />
        </Routes></React.Suspense>
      </Layout>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
