import type { Project, ProjectCategory } from '@/types/project';

export const categoryColors: Record<ProjectCategory, { base: string; overlay: string }> = {
  web: {
    base: '228 60% 46%',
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
  //============================================================================
  //================================1st Project=================================
  //============================================================================
  {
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

    // ✅ optional (si tu as un lien Behance / YouTube / Drive etc)
    liveUrl: 'https://www.behance.net/gallery/243171691/Promotional-Motion-Video',
    // liveLabel: 'View Project',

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

    toolsUsed: [{ name: 'After Effects', category: 'Animation' }],

    result: {
      overview: 'Clear and persuasive video.',
      valuePoints: ['Better understanding', 'Sales support'],
    },

    // ✅ NEW: slug-based navigation (instead of nextProjectId)
    nextProjectSlug: 'hse-evacuation-plan',
  },

  //============================================================================
  //================================2nd Project=================================
  //============================================================================
  {
    id: 2,
    slug: 'hse-evacuation-plan',
    title: 'HSE Evacuation Plan',
    subtitle: 'A print-ready evacuation plan designed for real-world emergency use.',
    category: 'graphic',

    thumbnail: '/projects/hse-evacuation-plan/thumbnail.png',

    // ✅ Gallery / slider mode (e-commerce style)
    heroMedia: {
      type: 'slider',
      src: '/projects/hse-evacuation-plan/hero.png',
      images: [
        '/projects/hse-evacuation-plan/hero.png',
        '/projects/hse-evacuation-plan/hero2.png',
        '/projects/hse-evacuation-plan/hero2 copy.png',
        '/projects/hse-evacuation-plan/hero2 copy 2.png',
        // Ajoute ici tes autres images
        // '/projects/hse-evacuation-plan/2.png',
        // '/projects/hse-evacuation-plan/3.png',
        // '/projects/hse-evacuation-plan/mockup.png',
      ],
    },

    // ✅ optional link (Behance / Drive / client post etc)
    // liveUrl: 'https://www.behance.net/gallery/243171691/Promotional-Motion-Video',
    // liveLabel: 'View on Behance',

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
      situation: 'Only a Google Maps location and verbal safety instructions were provided.',
      objective: 'Create a clear, readable evacuation plan suitable for large-format printing.',
    },

    challenge: {
      overview: 'Balancing site scale, visual clarity, and emergency readability.',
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
        details: ['Google Maps reference', 'Zone definition', 'Circulation mapping'],
      },
      {
        title: 'Scale Optimization',
        description: 'Improving readability for critical areas.',
        details: ['Zoomed administration area', 'Legend system design', 'Emergency-focused layout'],
      },
    ],

    skills: ['Information Design', 'Safety-Oriented Design', 'Print Layout'],

    toolsUsed: [
      { name: 'Illustrator', category: 'Design' },
      { name: 'InDesign', category: 'Print' },
    ],

    result: {
      overview: 'A clear and professional evacuation plan adapted to real-world constraints.',
      valuePoints: ['Improved emergency readability', 'Print-ready A1 format', 'Reusable safety system'],
    },

    // ✅ Optionnel: si tu as un 3e projet
    // nextProjectSlug: 'some-next-project',
  },
  //============================================================================
  //================================3rd Project=================================
  //============================================================================
  {
    id: 3,
    slug: 'paint-bucket-label-design',

    title: 'Paint Bucket Label Design',
    subtitle: 'Translating AI concepts into a print-ready, industrial labeling system for real-world production.',
    category: 'graphic',

    thumbnail: '/projects/afrikote/hero.png',

    heroMedia: {
      type: 'slider',
      src: '/projects/afrikote/hero.png',
      images: [
        '/projects/afrikote/white-bucket-3d.jpg',
        '/projects/afrikote/red-bucket-3d.jpg',
        '/projects/afrikote/red-bucket-flat.png',
        '/projects/afrikote/white-bucket-flat.png',
        '/projects/afrikote/gabaret.png',
        
      ],
    },

    tags: ['Packaging Design', 'Print Production', 'Industrial Design'],
    tools: ['Illustrator', 'Prepress Setup'],

    // Optional — if you publish it on Behance / Drive / Website
    liveUrl: 'https://www.behance.net/your-project-link',
    liveLabel: 'View on Behance',

    snapshot: {
      client: 'Industrial Paint Supplier',
      industry: 'Construction & Coatings',
      projectType: 'Product Label & Print Design',
      role: 'Graphic Designer',
      deliverables: [
        'Print-ready AI file',
        'Industrial label layout',
        'Prepress package',
      ],
      duration: '2 weeks',
    },

    context: {
      clientDescription:
        'A paint manufacturer preparing a new product line for physical distribution and retail display.',
      situation:
        'The client provided two AI-generated concept images and a technical template with exact millimeter measurements for a cylindrical paint bucket.',
      objective:
        'Transform conceptual visuals into a precise, production-ready flat design that can be printed, wrapped, and applied accurately on a real industrial paint bucket.',
    },

    challenge: {
      overview:
        'Bridging the gap between visual concept and physical production on a cylindrical surface.',
      points: [
        'Maintaining visual consistency when wrapping a flat design around a curved object',
        'Ensuring text readability at multiple viewing distances',
        'Respecting strict print margins, bleed areas, and industrial production constraints',
      ],
    },

    responsibilities: [
      'Technical template analysis',
      'Flat-to-cylinder layout reconstruction',
      'Visual hierarchy system design',
      'Print and prepress optimization',
      'Final AI production file delivery',
    ],

    process: [
      {
        title: 'Template Analysis',
        description:
          'Understanding the physical and technical constraints of the paint bucket and printing process.',
        details: [
          'Millimeter-based measurement validation',
          'Identification of safe zones and dead zones',
          'Print margin and bleed setup',
        ],
      },
      {
        title: 'Surface Reconstruction',
        description:
          'Rebuilding the cylindrical surface as a continuous flat design system.',
        details: [
          'Wrap alignment strategy',
          'Visual continuity planning',
          'Content flow mapping',
        ],
      },
      {
        title: 'Information Hierarchy',
        description:
          'Structuring the label for clarity, impact, and functional readability.',
        details: [
          'Brand and product emphasis',
          'Usage and technical data placement',
          'Regulatory and safety information layout',
        ],
      },
      {
        title: 'Production Delivery',
        description:
          'Preparing the final file for industrial printing and long-term reuse.',
        details: [
          'CMYK color setup',
          '1:1 scale export',
          'Print-ready AI packaging',
        ],
      },
    ],

    skills: [
      'Print Production Design',
      'Packaging Systems',
      'Visual Hierarchy',
      'Industrial Branding',
    ],

    toolsUsed: [
      { name: 'Adobe Illustrator', category: 'Design' },
      { name: 'Prepress Standards', category: 'Print Production' },
    ],

    result: {
      overview:
        'A fully production-ready labeling system that transforms AI concepts into a reliable, real-world industrial product.',
      valuePoints: [
        'Reduced printing errors and production risks',
        'Improved brand visibility in retail and warehouse environments',
        'Reusable labeling system for future product lines',
      ],
    },

    nextProjectSlug: 'next-project-slug-here',
  }
];
