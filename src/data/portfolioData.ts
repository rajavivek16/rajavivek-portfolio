export interface SkillCategory {
  id: string;
  title: string;
  background: string;
  textColor: string;
  pillBg: string;
  pillText: string;
  pillBorder: string;
  pills: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  badgeColor: string;
}

export type GraphicCategory =
  | 'Creative Posters'
  | 'Posters'
  | 'Logos'
  | 'Hoodies & Merch'
  | 'ID Cards'
  | 'Brochures'
  | 'Stories';

export interface GraphicWorkItem {
  id: string;
  title: string;
  category: GraphicCategory;
  year: string;
  tone: string;
  description: string;
  image: string;
}

export interface UiUxWorkItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  gallery?: string[];
}

export interface FeaturedProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  cardBg: string;
  numberColor: string;
  titleColor: string;
  subtitleColor: string;
  image: string;
  description: string;
  tags: string[];
  gallery: string[];
}

export const PORTFOLIO_INFO = {
  monogram: 'RV.',
  name: 'RAJA VIVEK',
  roles: 'UI/UX DESIGNER · WEB DEVELOPER · CREATIVE DESIGNER',
  heroTagline:
    'Turning ideas into meaningful digital experiences through design, technology and creativity.',
  email: 'polojurajavivek@gmail.com',
  linkedinUrl:
    'https://www.linkedin.com/in/rajavivek-poloju-5a0ba3344?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  about: {
    eyebrow: 'ABOUT',
    badge: 'i’m Vivek',
    headline: 'Curious by nature. Creative by design.',
    bioLead: 'I’m Rajavivek.',
    bioBody:
      'A creative enthusiast passionate about designing digital experiences, developing websites and exploring new ways to bring ideas to life. I enjoy the intersection of visual design, technology and problem solving.',
    highlights: [
      'B.Tech 3rd year student at MLR Institute of Technology',
      'Member of CIE-MLRIT (Centre for Innovation & Entrepreneurship) & APEX',
    ],
  },
  footerTagline:
    'Independent designer and creative director crafting distinctive brands and digital experiences.',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ui-ux',
    title: 'UI UX',
    background: '#6e63ff',
    textColor: '#ffffff',
    pillBg: 'rgba(255, 255, 255, 0.08)',
    pillText: '#ffffff',
    pillBorder: 'rgba(255, 255, 255, 0.85)',
    pills: [
      'Wireframing',
      'Prototyping',
      'User Research',
      'UX Strategy',
      'Interface Design',
      'Design Systems',
    ],
  },
  {
    id: 'graphic-design',
    title: 'GRAPHIC DESIGN',
    background: '#ffffff',
    textColor: '#000000',
    pillBg: '#e8ff78',
    pillText: '#111111',
    pillBorder: '#111111',
    pills: [
      'Branding',
      'Typography',
      'Logo Design',
      'Poster Design',
      'Visual Identity',
      'Color Theory',
    ],
  },
  {
    id: 'web-development',
    title: 'WEB DEVELOPMENT',
    background: '#db5eb6',
    textColor: '#ffffff',
    pillBg: 'rgba(255, 255, 255, 0.08)',
    pillText: '#ffffff',
    pillBorder: 'rgba(255, 255, 255, 0.85)',
    pills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Responsive Design',
      'Frontend Development',
      'Web Interactions',
    ],
  },
  {
    id: 'creative-direction',
    title: 'CREATIVE DIRECTION',
    background: '#ffffff',
    textColor: '#000000',
    pillBg: '#e8ff78',
    pillText: '#111111',
    pillBorder: '#111111',
    pills: [
      'Visual Storytelling',
      'Creative Thinking',
      'Art Direction',
      'Concept Development',
      'Content Creation',
      'Video Editing',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'UNDERSTAND',
    description: 'Learn the goal, the audience, and what people need.',
    badgeColor: '#E8FF78',
  },
  {
    number: '02',
    title: 'PLAN',
    description: 'Shape the ideas, content, and site structure.',
    badgeColor: '#DB5EB6',
  },
  {
    number: '03',
    title: 'DESIGN',
    description: 'Create the visual style, layout, and details.',
    badgeColor: '#FF894A',
  },
  {
    number: '04',
    title: 'BUILD',
    description: 'Bring the design to life as a working website.',
    badgeColor: '#FFD737',
  },
  {
    number: '05',
    title: 'LAUNCH',
    description: 'Test, polish, and publish the finished website.',
    badgeColor: '#70C8FF',
  },
];

export const GRAPHIC_CATEGORIES: GraphicCategory[] = [
  'Creative Posters',
  'Posters',
  'Logos',
  'Hoodies & Merch',
  'ID Cards',
  'Brochures',
  'Stories',
];

export const GRAPHIC_WORKS: GraphicWorkItem[] = [
  {
    id: 'gd-dodge',
    title: 'Dodge Charger',
    category: 'Creative Posters',
    year: '2026',
    tone: '#575757',
    description: 'Automotive creative poster composition with dramatic lighting and typography.',
    image: '/works/graphic/Dodge charger(creative poster).png',
  },
  {
    id: 'gd-ironman',
    title: 'Iron Man',
    category: 'Creative Posters',
    year: '2026',
    tone: '#808080',
    description: 'Character-focused creative poster featuring bold contrast and texture.',
    image: '/works/graphic/iron man(creative poster).png',
  },
  {
    id: 'gd-moonknight',
    title: 'Moon Knight',
    category: 'Creative Posters',
    year: '2026',
    tone: '#aeaeae',
    description: 'Moody editorial poster series with layered depth and visual storytelling.',
    image: '/works/graphic/MoonKnight(creative poster).png',
  },
  {
    id: 'gd-prabhas',
    title: 'Prabhas Tribute',
    category: 'Creative Posters',
    year: '2026',
    tone: '#575757',
    description: 'High-impact stylized portrait poster built with expressive typography.',
    image: '/works/graphic/prabhas(creative poster).png',
  },
  {
    id: 'gd-equinox-poster',
    title: 'Equinox Event Poster',
    category: 'Posters',
    year: '2026',
    tone: '#808080',
    description: 'Official promotional poster created for Equinox campus fest.',
    image: '/works/graphic/equinox(poster).png',
  },
  {
    id: 'gd-ipl-poster',
    title: 'IPL Matchday Poster',
    category: 'Posters',
    year: '2026',
    tone: '#aeaeae',
    description: 'High-energy sports visual poster crafted for digital campaigns.',
    image: '/works/graphic/ipl(poster).png',
  },
  {
    id: 'gd-carnival-poster',
    title: 'Workshop Carnival',
    category: 'Posters',
    year: '2026',
    tone: '#dfdfdf',
    description: 'Vibrant workshop carnival poster showcasing schedule and visual theme.',
    image: '/works/graphic/Workshop Carnival (poster).png',
  },
  {
    id: 'gd-acic-logo',
    title: 'ACIC-MLRITF Identity',
    category: 'Logos',
    year: '2026',
    tone: '#575757',
    description: 'Institutional logo design for ACIC-MLRIT Foundation.',
    image: '/works/graphic/ACIC-MLRITF(LOGO).png',
  },
  {
    id: 'gd-corechip-logo',
    title: 'CoreChip Logo',
    category: 'Logos',
    year: '2026',
    tone: '#808080',
    description: 'Geometric tech brand mark and wordmark for CoreChip.',
    image: '/works/graphic/corechip(logo).png',
  },
  {
    id: 'gd-equinox-logo',
    title: 'Equinox Logo',
    category: 'Logos',
    year: '2026',
    tone: '#aeaeae',
    description: 'Custom event logotype built for Equinox merchandise and stage visuals.',
    image: '/works/graphic/EQUINOX(LOGO)-1.png',
  },
  {
    id: 'gd-twisted-1',
    title: 'Twisted Minds Mark',
    category: 'Logos',
    year: '2026',
    tone: '#575757',
    description: 'Primary logomark crafted for Twisted Minds.',
    image: '/works/graphic/TWISTED MINDS(LOGO).png',
  },
  {
    id: 'gd-twisted-2',
    title: 'Twisted Minds Alt',
    category: 'Logos',
    year: '2026',
    tone: '#808080',
    description: 'Alternate lockup and emblem exploration for Twisted Minds.',
    image: '/works/graphic/TWISTED MINDS(LOGO)-1.png',
  },
  {
    id: 'gd-cie-hoodie',
    title: 'CIE Official Hoodie',
    category: 'Hoodies & Merch',
    year: '2026',
    tone: '#575757',
    description: 'Apparel graphic and back-print layout for CIE-MLRIT members.',
    image: '/works/graphic/cie(hoodie).png',
  },
  {
    id: 'gd-code-hoodie',
    title: 'Code Club Hoodie',
    category: 'Hoodies & Merch',
    year: '2026',
    tone: '#808080',
    description: 'Developer apparel design balancing typographic clarity and comfort.',
    image: '/works/graphic/code (hoodie).png',
  },
  {
    id: 'gd-hoodie-3',
    title: 'Campus Merch Concept',
    category: 'Hoodies & Merch',
    year: '2026',
    tone: '#aeaeae',
    description: 'Custom streetwear-inspired hoodie artwork.',
    image: '/works/graphic/hoodie.png',
  },
  {
    id: 'gd-club-id',
    title: 'Club Member ID Card',
    category: 'ID Cards',
    year: '2026',
    tone: '#575757',
    description: 'Clean vertical credential pass designed for club members.',
    image: '/works/graphic/club id(id card).png',
  },
  {
    id: 'gd-equinox-id',
    title: 'Equinox Event Pass',
    category: 'ID Cards',
    year: '2026',
    tone: '#808080',
    description: 'Custom lanyard ID card layout for Equinox organizers and attendees.',
    image: '/works/graphic/equinox(id card).png',
  },
  {
    id: 'gd-carnival-id',
    title: 'Workshop Carnival ID',
    category: 'ID Cards',
    year: '2026',
    tone: '#aeaeae',
    description: 'Print-ready event badge system for Workshop Carnival.',
    image: '/works/graphic/workshop carnival(id card).png',
  },
  {
    id: 'gd-brochure-1',
    title: 'Event Brochure Front',
    category: 'Brochures',
    year: '2026',
    tone: '#575757',
    description: 'Structured editorial brochure layout built for print and digital sharing.',
    image: '/works/graphic/BROCHURE.png',
  },
  {
    id: 'gd-brochure-2',
    title: 'Event Brochure Spread',
    category: 'Brochures',
    year: '2026',
    tone: '#808080',
    description: 'Inner spread highlighting schedules, highlights, and typography.',
    image: '/works/graphic/BROCHURE-1.png',
  },
  {
    id: 'gd-story-0',
    title: 'Social Story 01',
    category: 'Stories',
    year: '2026',
    tone: '#575757',
    description: 'Vertical social story visual crafted for announcements and engagement.',
    image: '/works/graphic/storys.png',
  },
  {
    id: 'gd-story-1',
    title: 'Social Story 02',
    category: 'Stories',
    year: '2026',
    tone: '#808080',
    description: 'Cohesive Instagram story frame with bold callout hierarchy.',
    image: '/works/graphic/storys-1.png',
  },
  {
    id: 'gd-story-2',
    title: 'Social Story 03',
    category: 'Stories',
    year: '2026',
    tone: '#aeaeae',
    description: 'Event teaser story layout with crisp visual balance.',
    image: '/works/graphic/storys-2.png',
  },
  {
    id: 'gd-story-3',
    title: 'Social Story 04',
    category: 'Stories',
    year: '2026',
    tone: '#808080',
    description: 'Branded story series built for rapid campus outreach.',
    image: '/works/graphic/storys-3.png',
  },
  {
    id: 'gd-story-4',
    title: 'Social Story 05',
    category: 'Stories',
    year: '2026',
    tone: '#dfdfdf',
    description: 'Closing highlight frame in the vertical story campaign.',
    image: '/works/graphic/storys-4.png',
  },
];

// Featured 7 items for Home Coverflow Carousel
export const GRAPHIC_CAROUSEL_ITEMS: GraphicWorkItem[] = [
  GRAPHIC_WORKS[0], // Dodge Charger
  GRAPHIC_WORKS[1], // Iron Man
  GRAPHIC_WORKS[4], // Equinox Poster
  GRAPHIC_WORKS[2], // Moon Knight (Centerpiece)
  GRAPHIC_WORKS[3], // Prabhas
  GRAPHIC_WORKS[6], // Workshop Carnival Poster
  GRAPHIC_WORKS[5], // IPL Poster
];

export const UIUX_WORKS_ROW_1: UiUxWorkItem[] = [
  {
    id: 'ux-hampi-1',
    title: 'Hampi Foods — Hero',
    category: 'WEB DESIGN',
    year: '2026',
    description: 'Cultural culinary storytelling platform with warm heritage aesthetics.',
    tags: ['Web Design', 'UI/UX', 'Brand'],
    image: '/works/uiux/HAMPI FOODS.png',
    gallery: [
      '/works/uiux/HAMPI FOODS.png',
      '/works/uiux/HAMPI FOODS 2.png',
      '/works/uiux/HAMPI FOODS 3.png',
    ],
  },
  {
    id: 'ux-ems-1',
    title: 'Event Management System',
    category: 'DESIGN SYSTEM',
    year: '2026',
    description: 'End-to-end campus event registration and organizer dashboard UI.',
    tags: ['UI/UX', 'Design System', 'Dashboard'],
    image: '/works/uiux/EVENT MANAGEMENT SYSTEM.png',
    gallery: [
      '/works/uiux/EVENT MANAGEMENT SYSTEM.png',
      '/works/uiux/EVENT MANAGEMENT SYSTEM-1.png',
    ],
  },
  {
    id: 'ux-hango-1',
    title: 'Hango — Discovery UI',
    category: 'MOBILE & WEB UI',
    year: '2026',
    description: 'Modern social & discovery interface designed for seamless exploration.',
    tags: ['Product UI', 'Prototyping'],
    image: '/works/uiux/HANGO 1.png',
    gallery: ['/works/uiux/HANGO 1.png', '/works/uiux/HANGO 2.png'],
  },
  {
    id: 'ux-launchpad-1',
    title: 'LaunchPad — Landing',
    category: 'WEB INTERFACE',
    year: '2026',
    description: 'Startup incubator web portal focused on conversion and clean hierarchy.',
    tags: ['Web Design', 'Startup', 'UI'],
    image: '/works/uiux/LaunchPad.png',
    gallery: ['/works/uiux/LaunchPad.png', '/works/uiux/LaunchPad2.png'],
  },
  {
    id: 'ux-drishya',
    title: 'Dhrushy — 3D Web Showcase',
    category: 'WEB + 3D',
    year: '2026',
    description: 'Immersive heritage showcase blending spatial depth and editorial layout.',
    tags: ['3D Web', 'Visual Design'],
    image: '/works/uiux/Drishya.png',
    gallery: ['/works/uiux/Drishya.png'],
  },
];

export const UIUX_WORKS_ROW_2: UiUxWorkItem[] = [
  {
    id: 'ux-hampi-2',
    title: 'Hampi Foods — Menu & Flow',
    category: 'USER EXPERIENCE',
    year: '2026',
    description: 'Clean menu exploration and heritage dish showcase screens.',
    tags: ['UX Flow', 'Responsive'],
    image: '/works/uiux/HAMPI FOODS 2.png',
    gallery: [
      '/works/uiux/HAMPI FOODS 2.png',
      '/works/uiux/HAMPI FOODS 3.png',
      '/works/uiux/HAMPI FOODS.png',
    ],
  },
  {
    id: 'ux-ems-2',
    title: 'EMS — Portal Views',
    category: 'INTERFACE',
    year: '2026',
    description: 'Streamlined participant management and schedule architecture.',
    tags: ['Dashboard', 'UI System'],
    image: '/works/uiux/EVENT MANAGEMENT SYSTEM-1.png',
    gallery: [
      '/works/uiux/EVENT MANAGEMENT SYSTEM-1.png',
      '/works/uiux/EVENT MANAGEMENT SYSTEM.png',
    ],
  },
  {
    id: 'ux-hango-2',
    title: 'Hango — Interactive Cards',
    category: 'INTERACTION',
    year: '2026',
    description: 'Card-driven browsing and smooth interaction states.',
    tags: ['Interaction', 'UI/UX'],
    image: '/works/uiux/HANGO 2.png',
    gallery: ['/works/uiux/HANGO 2.png', '/works/uiux/HANGO 1.png'],
  },
  {
    id: 'ux-launchpad-2',
    title: 'LaunchPad — Program View',
    category: 'PRODUCT DESIGN',
    year: '2026',
    description: 'Structured program timeline and founder onboarding experience.',
    tags: ['Wireframing', 'Web App'],
    image: '/works/uiux/LaunchPad2.png',
    gallery: ['/works/uiux/LaunchPad2.png', '/works/uiux/LaunchPad.png'],
  },
  {
    id: 'ux-hampi-3',
    title: 'Hampi Foods — Details',
    category: 'VISUAL UI',
    year: '2026',
    description: 'Detail-rich visual layout celebrating authentic flavors.',
    tags: ['Typography', 'UI Design'],
    image: '/works/uiux/HAMPI FOODS 3.png',
    gallery: [
      '/works/uiux/HAMPI FOODS 3.png',
      '/works/uiux/HAMPI FOODS.png',
      '/works/uiux/HAMPI FOODS 2.png',
    ],
  },
];

export const ALL_UIUX_WORKS: UiUxWorkItem[] = [
  ...UIUX_WORKS_ROW_1,
  ...UIUX_WORKS_ROW_2,
];

export const FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: 'proj-hampi',
    number: '01',
    title: 'HAMPI FOODS',
    subtitle: 'WEB DEVELOPMENT + UI/UX',
    cardBg: '#6e63ff',
    numberColor: '#ffffff',
    titleColor: '#ffffff',
    subtitleColor: 'rgba(255,255,255,0.88)',
    image: '/assets/project-hampi.jpg',
    description:
      'A rich digital experience for Hampi Foods combining authentic heritage branding, responsive web development, and seamless ordering & showcase flows.',
    tags: ['Web Development', 'UI/UX Design', 'Brand Experience'],
    gallery: [
      '/works/uiux/HAMPI FOODS.png',
      '/works/uiux/HAMPI FOODS 2.png',
      '/works/uiux/HAMPI FOODS 3.png',
    ],
  },
  {
    id: 'proj-skillsense',
    number: '02',
    title: 'SKILL SENSE',
    subtitle: 'WEB DEVELOPMENT + DATA ANALYTICS',
    cardBg: '#e8ff78',
    numberColor: '#6e63ff',
    titleColor: '#6e63ff',
    subtitleColor: '#6e63ff',
    image: '/assets/project-skillsense.jpg',
    description:
      'An analytics-driven skill intelligence platform designed to visualize talent metrics, surface growth insights, and guide learning paths clearly.',
    tags: ['Web Development', 'Data Analytics', 'Dashboard UI'],
    gallery: ['/assets/project-skillsense.jpg'],
  },
  {
    id: 'proj-ems',
    number: '03',
    title: 'EVENT MANAGEMENT SYSTEM',
    subtitle: 'UI/UX + DESIGN SYSTEM',
    cardBg: '#db5eb6',
    numberColor: '#ffffff',
    titleColor: '#ffffff',
    subtitleColor: 'rgba(255,255,255,0.9)',
    image: '/assets/project-ems.jpg',
    description:
      'A scalable college event management platform built on a cohesive design system—simplifying registrations, schedules, and organizer workflows.',
    tags: ['UI/UX', 'Design System', 'Product Design'],
    gallery: [
      '/works/uiux/EVENT MANAGEMENT SYSTEM.png',
      '/works/uiux/EVENT MANAGEMENT SYSTEM-1.png',
    ],
  },
  {
    id: 'proj-dhrushy',
    number: '04',
    title: 'DHRUSHY',
    subtitle: 'WEB DEVELOPMENT + 3D',
    cardBg: '#70c8ff',
    numberColor: '#e8ff78',
    titleColor: '#ffffff',
    subtitleColor: 'rgba(255,255,255,0.92)',
    image: '/assets/project-dhrushy.jpg',
    description:
      'An interactive 3D web experience bringing heritage architecture and cultural storytelling to the browser with spatial depth and motion.',
    tags: ['Web Development', '3D Experience', 'Creative Direction'],
    gallery: ['/works/uiux/Drishya.png', '/assets/project-dhrushy.jpg'],
  },
];
