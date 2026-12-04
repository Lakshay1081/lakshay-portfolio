import vidhinaad from './assets/vidhinaad.webp';
import crimenet from './assets/crimenet-ai.webp';
import trakTwin from './assets/trak-twin.webp';

export const resumePdf = '/resume/Lakshay-Pareek-UIUX-Resume.pdf';

export const projects = {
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


export const projectList = Object.values(projects);
export const projectDetails = {
  vidhinaad: { type: 'Client website', date: 'Jul – Aug 2026', scope: 'Freelance UI/UX design and frontend implementation', constraints: 'Clear legal-service content, trust and responsive enquiry pathways', task: 'Find a relevant legal service, then locate the consultation contact.', metric: 'Task success, time to find contact, and confidence in the firm.' },
  crimenet: { type: 'Concept / hackathon-oriented prototype', date: '2026', scope: 'Information architecture, interface and interaction design', constraints: 'Synthetic data; human review; no validated operational outcomes', task: 'Review a fictional lead, identify its supporting and contradictory evidence, and explain the next review step.', metric: 'Task success, interpretation accuracy, time on task and clarity ratings.', figma: 'gsbRB4N8QT7Q05Uc12hd49', wire: '3-68', proto: '5-68' },
  'trak-twin': { type: 'Personal concept prototype', scope: 'Onboarding, matching, profiles, communication and trip-planning interfaces', constraints: 'Simulated services; compatibility and trust concepts are not validated', task: 'Complete a demo profile and explain why a suggested companion matches.', metric: 'Completion, errors, time on task and clarity of match reasons.', figma: 'o67UL3bhBYY6o3KtfVlSvW', wire: '3-30', proto: '6-30' },
};

