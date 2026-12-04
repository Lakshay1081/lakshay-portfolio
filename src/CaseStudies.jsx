import React from 'react';
import {Link} from 'react-router-dom';
import {projectList, projectDetails} from './project-data.js';
import {useReveal, CaseStudyImage} from './shared.jsx';
import vidhinaad from './assets/vidhinaad.webp';
import crimenet from './assets/crimenet-ai.webp';
import vidhinaadHomeDesktopShot from './assets/case-study-screenshots/vidhinaad-home-desktop.webp';
import vidhinaadHomeFullpageShot from './assets/case-study-screenshots/vidhinaad-home-fullpage.webp';
import vidhinaadServicesShot from './assets/case-study-screenshots/vidhinaad-services.webp';
import vidhinaadPartnersShot from './assets/case-study-screenshots/vidhinaad-partners.webp';
import vidhinaadContactShot from './assets/case-study-screenshots/vidhinaad-contact.webp';
import vidhinaadMobileShot from './assets/case-study-screenshots/vidhinaad-mobile.webp';
import crimenetCommandCenterShot from './assets/case-study-screenshots/crimenet-command-center.webp';
import crimenetNetworkAnalysisShot from './assets/case-study-screenshots/crimenet-network-analysis.webp';
import crimenetMapTimelineShot from './assets/case-study-screenshots/crimenet-map-timeline.webp';
import crimenetLeadValidationShot from './assets/case-study-screenshots/crimenet-lead-validation.webp';
import crimenetInvestigationReplayShot from './assets/case-study-screenshots/crimenet-investigation-replay.webp';
import trakTwinHomepageShot from './assets/case-study-screenshots/trak-twin-homepage.webp';
import trakTwinOnboardingShot from './assets/case-study-screenshots/trak-twin-onboarding.webp';
import trakTwinMatchResultsShot from './assets/case-study-screenshots/trak-twin-match-results.webp';
import trakTwinMatchProfileShot from './assets/case-study-screenshots/trak-twin-match-profile.webp';
import trakTwinSafetyShot from './assets/case-study-screenshots/trak-twin-safety.webp';

export default function ProjectPage({ project }) {
  const root = React.useRef(null);
  const [sections, setSections] = React.useState([]);
  const [activeSection, setActiveSection] = React.useState('case-overview');
  const info = projectDetails[project.slug];
  useReveal();
  React.useLayoutEffect(() => {
    const content = root.current;
    if (!content) return;
    const list = [...content.querySelectorAll('section')].flatMap((section, i) => {
      const label = section.querySelector('.case-section-label, .v-section-head > :last-child, .tt-section-head > :last-child');
      if (!label) return [];
      const title = label.textContent.trim();
      const id = `case-${i}-${title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}`;
      section.id = id;
      return [{id,title}];
    });
    setSections(list);
    const update = () => {
      const top = Math.max(130, window.innerHeight * .18);
      const current = [...list].reverse().find(item => document.getElementById(item.id)?.getBoundingClientRect().top <= top);
      setActiveSection(current?.id || 'case-overview');
    };
    window.addEventListener('scroll', update, {passive:true}); update();
    return () => window.removeEventListener('scroll', update);
  }, [project.slug]);
  const Case = ({vidhinaad:VidhinaadCaseStudy, crimenet:CrimenetCaseStudy, 'trak-twin':TrakTwinCaseStudy})[project.slug];
  const next = projectList[projectList.findIndex(p => p.slug === project.slug)+1];
  return <div ref={root} className="recruiter-case">
    <section id="case-overview" className="container recruiter-overview">
      <div className="recruiter-overview-top"><span className="eyebrow"><span className="dot" /> CASE STUDY {project.number} / {info.type}</span><Link className="text-link" to="/work">← All work</Link></div>
      <h1 className="recruiter-case-title">{project.title}</h1>
      <p className="recruiter-summary">{project.summary}</p>
      <div className="recruiter-facts"><div><span>MY SCOPE</span><strong>{info.scope}</strong></div><div><span>PROJECT TYPE{info.date ? ' / DATE' : ''}</span><strong>{info.type}{info.date && ` · ${info.date}`}</strong></div><div><span>CONSTRAINTS</span><strong>{info.constraints}</strong></div></div>
      <div className="recruiter-actions"><a className="button button-primary" href={project.live} target="_blank" rel="noopener noreferrer">{info.type.includes('prototype') ? 'Open demo' : 'View live website'} ↗</a>{info.figma && <><a className="button button-outline" href={`https://www.figma.com/design/${info.figma}?node-id=${info.wire}`} target="_blank" rel="noopener noreferrer">View wireframes ↗</a><a className="button button-outline" href={`https://www.figma.com/design/${info.figma}?node-id=${info.proto}`} target="_blank" rel="noopener noreferrer">Figma prototype ↗</a></>}</div>
      {info.figma && <p className="recruiter-note">Figma wireframes and prototype document the implemented experience retrospectively; they are not presented as original research or evidence of pre-build testing.</p>}
      <details className="recruiter-evaluation"><summary>Research status & evaluation plan</summary><p>The user needs and journey maps in this case study are design hypotheses. No primary research or measured usability results are claimed here.</p><p><strong>Proposed task:</strong> {info.task}</p><p><strong>Measure:</strong> {info.metric} Compare the current interface with a revised version using the same task and report observations, sample size and limitations. Evaluation is planned, not completed.</p></details>
    </section>
    <nav className="recruiter-toc container" aria-label="Case study sections"><label htmlFor="case-jump">ON THIS PAGE</label><select id="case-jump" value={activeSection} onChange={e=>{const id=e.target.value;setActiveSection(id);const el=document.getElementById(id);el?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}}><option value="case-overview">Overview & design links</option>{sections.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select><Link className="text-link" to="/work">All work ↗</Link></nav>
    <Case project={project} />
    <section className="container recruiter-next"><span className="eyebrow">CONTINUE EXPLORING</span><Link className="button button-primary" to={next ? `/work/${next.slug}` : '/work'}>{next ? `Next: ${next.title}` : 'Back to all work'} ↗</Link></section>
  </div>;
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
    <div className="case-study case-navy case-vidhinaad">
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
            <h2>Structuring the service experience.</h2>
            <p>The interface decisions focused on page hierarchy, service grouping, consultation actions and responsive layout. Early design artifacts are not included in this case study; the final screens illustrate those decisions.</p>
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
          <div className="v-artifact-note"><span>VIEW LENSES</span><p>The prototype screens show network exploration and geographic / temporal context as real interface views. The timeline diagram remains a conceptual aid to explain the separate question it answers.</p></div>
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
          <div className="v-artifact-note"><span>ARTIFACT NOTE</span><p>The Figma links above document the wireframe structure and prototype retrospectively. Original before-and-after iterations and measured test results are not presented.</p></div>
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
    <div className="case-study case-cyan case-trak-twin">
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
          <div className="tt-walk-intro"><h2>A connected journey from discovery to reflection.</h2><p>The product screens are placed beside the relevant matching, onboarding, trust and safety decisions above. This section follows the remaining documented journey as a conceptual journey, including stages not shown in the screenshots.</p></div>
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
        <div className="container"><div className="tt-cta-inner"><div><span className="eyebrow"><span className="dot" /> NEXT</span><h2>Explore the prototype, then see how the next product problem was approached.</h2></div><div className="tt-cta-actions"><a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Explore the prototype <span>↗</span></a></div></div></div>
      </section>
    </div>
  );
}

function DecisionRow({ index, title, body }) {
  const [open, setOpen] = React.useState(false);
  return (
    <button type="button" aria-expanded={open} className={`decision-row ${open ? 'open' : ''}`} onClick={() => setOpen(v => !v)}>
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

