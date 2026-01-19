//import type { Project } from '@/types/project';

// Categories Colors

//export const categoryColors: Record<string, { base: string; overlay: string }> = {
import type { Project, ProjectCategory } from '@/types/project';

export const categoryColors: Record<ProjectCategory, { base: string; overlay: string }> = {

  web: {
    base: '228 60% 46%',     // HSL
    overlay: 'rgba(47, 66, 189, 0.5)',
  },
  graphic: {
    base: '17 98% 60%',
    overlay: 'rgba(253, 108, 53, 0.5)',
  },
  video: {
    base: '10 90% 65%',
    overlay: 'rgba(246, 107, 77, 0.5)',
  },
  motion: {
    base: '250 50% 55%',
    overlay: 'rgba(112, 86, 201, 0.5)',
  },
};


export const projects: Project[] = [
  {
    //à ajouter en cas de projets dev:
    //github: 'https://github.com/username/saas-dashboard',
    //liveUrl: 'https://saas-dashboard.com',

    id: 1,
    slug: 'all-keys-branding',

    title: 'All Keys Branding',
    subtitle: 'Transforming complex digital concepts into a clear, engaging motion story.',
    category: 'motion',

    thumbnail: '/projects/all-keys-branding/thumbnail.png',

    tags: ['Motion Design', 'Branding'],
    tools: ['After Effects', 'Illustrator'],

    heroMedia: {
      type: 'video',
      src: '/projects/all-keys-branding/hero.mp4',
      poster: '/projects/all-keys-branding/thumbnail.png',
    },

    snapshot: {
      client: 'All Keys Digital',
      industry: 'Digital Marketing',
      projectType: 'Promotional Motion Video',
      role: 'Motion Designer',
      deliverables: ['60s Video'],
      duration: '3 weeks',
    },

    context: {
      clientDescription: 'Digital agency specialized in SEO.',
      situation: 'Complex services hard to explain.',
      objective: 'Clarify & convert.',
    },

    challenge: {
      overview: 'Explain complexity visually.',
      points: ['Clarity', 'Rhythm', 'Brand consistency'],
    },

    responsibilities: ['Direction', 'Animation', 'Sound'],

    process: [
      {
        title: 'Concept',
        description: 'Visual strategy',
        details: ['Moodboard', 'Storyboard'],
      },
    ],

    skills: ['Motion Design', 'Storytelling'],

    toolsUsed: [
      { name: 'After Effects', category: 'Animation' },
    ],

    result: {
      overview: 'Clear and persuasive video.',
      valuePoints: ['Better understanding', 'Sales support'],
    },

    nextProjectId: 2,
  },
  //===========================================
  {
  id: 2,
  slug: 'hse-evacuation-plan',
  title: 'HSE Evacuation Plan',
  subtitle: 'A print-ready evacuation plan designed for real-world emergency use.',
  category: 'graphic',

  thumbnail: '/projects/hse-evacuation-plan/thumbnail.png',

  heroMedia: {
    type: 'image',
    src: '/projects/hse-evacuation-plan/hero.png',
  },

  tags: ['HSE', 'Safety Design', 'Information Design'],
  tools: ['Illustrator', 'InDesign'],

  snapshot: {
    client: 'HSE Department',
    industry: 'Health & Safety',
    projectType: 'Evacuation Plan',
    role: 'Graphic Designer',
    deliverables: ['A1 evacuation plan'],
  },

  context: {
    clientDescription:
      'An HSE professional responsible for safety planning within an industrial farm.',
    situation:
      'Only a Google Maps location and verbal safety instructions were provided.',
    objective:
      'Create a clear, readable evacuation plan suitable for large-format printing.',
  },

  challenge: {
    overview:
      'Balancing site scale, visual clarity, and emergency readability.',
    points: [
      'Large site with multiple zones',
      'Administration area too small at natural scale',
      'Critical safety information needed instant clarity',
    ],
  },

  responsibilities: [
    'Site layout reconstruction',
    'Safety signage design',
    'Information hierarchy',
    'Print optimization',
  ],

  process: [
    {
      title: 'Spatial Reconstruction',
      description: 'Rebuilding the site layout from scratch.',
      details: [
        'Google Maps reference',
        'Zone definition',
        'Circulation mapping',
      ],
    },
    {
      title: 'Scale Optimization',
      description: 'Improving readability for critical areas.',
      details: [
        'Zoomed administration area',
        'Legend system design',
        'Emergency-focused layout',
      ],
    },
  ],

  skills: [
    'Information Design',
    'Safety-Oriented Design',
    'Print Layout',
  ],

  toolsUsed: [
    { name: 'Illustrator', category: 'Design' },
    { name: 'InDesign', category: 'Print' },
  ],

  result: {
    overview:
      'A clear and professional evacuation plan adapted to real-world constraints.',
    valuePoints: [
      'Improved emergency readability',
      'Print-ready A1 format',
      'Reusable safety system',
    ],
  },

  nextProjectId: 3,
}

];
