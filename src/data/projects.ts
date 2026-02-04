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

const resolveProjectI18n = (project: Project, language: string) => {
  if (!language.toLowerCase().startsWith('fr')) return project;
  const translation = project.i18n?.fr;
  if (!translation) return project;

  const resolveProcess = () => {
    if (!translation.process) return project.process;
    return translation.process.map((step, index) => {
      const base = project.process[index] ?? project.process[0];
      return {
        ...base,
        ...step,
        details: step.details ?? base?.details ?? [],
      };
    });
  };

  const resolveToolsUsed = () => {
    if (!translation.toolsUsed) return project.toolsUsed;
    return translation.toolsUsed.map((tool, index) => {
      const base = project.toolsUsed[index] ?? project.toolsUsed[0];
      return {
        ...base,
        ...tool,
      };
    });
  };

  return {
    ...project,
    title: translation.title ?? project.title,
    subtitle: translation.subtitle ?? project.subtitle,
    tags: translation.tags ?? project.tags,
    tools: translation.tools ?? project.tools,
    liveLabel: translation.liveLabel ?? project.liveLabel,
    snapshot: {
      ...project.snapshot,
      ...translation.snapshot,
      deliverables: translation.snapshot?.deliverables ?? project.snapshot.deliverables,
      duration: translation.snapshot?.duration ?? project.snapshot.duration,
    },
    context: {
      ...project.context,
      ...translation.context,
    },
    challenge: {
      ...project.challenge,
      ...translation.challenge,
      points: translation.challenge?.points ?? project.challenge.points,
    },
    responsibilities: translation.responsibilities ?? project.responsibilities,
    process: resolveProcess(),
    skills: translation.skills ?? project.skills,
    toolsUsed: resolveToolsUsed(),
    result: {
      ...project.result,
      ...translation.result,
      valuePoints: translation.result?.valuePoints ?? project.result.valuePoints,
    },
  };
};

export const getLocalizedProject = (project: Project, language: string) =>
  resolveProjectI18n(project, language);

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

    thumbnail: '/projects/all-keys-branding/thumbnail.webp',

    tags: ['Motion Design', 'Branding'],
    tools: ['After Effects', 'Illustrator'],

    heroMedia: {
      type: 'video',
      src: '/projects/all-keys-branding/hero.mp4',
      poster: '/projects/all-keys-branding/thumbnail.webp',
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

    i18n: {
      fr: {
        subtitle:
          'Transformer des concepts digitaux complexes en une histoire motion claire et engageante.',
        tags: ['Motion Design', 'Branding'],
        snapshot: {
          industry: 'Marketing digital',
          projectType: 'Video motion promotionnelle',
          role: 'Motion Designer',
          deliverables: ['Video 60s'],
          duration: '3 semaines',
        },
        context: {
          clientDescription: 'Agence digitale specialisee en SEO.',
          situation: 'Services complexes difficiles a expliquer.',
          objective: 'Clarifier et convertir.',
        },
        challenge: {
          overview: 'Expliquer la complexite visuellement.',
          points: ['Clarite', 'Rythme', 'Coherence de marque'],
        },
        responsibilities: ['Direction', 'Animation', 'Son'],
        process: [
          {
            title: 'Concept',
            description: 'Strategie visuelle',
            details: ['Moodboard', 'Storyboard'],
          },
        ],
        result: {
          overview: 'Video claire et persuasive.',
          valuePoints: ['Meilleure comprehension', 'Support aux ventes'],
        },
      },
    },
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

    thumbnail: '/projects/hse-evacuation-plan/thumbnail.webp',
    thumbnailSrcSet:
      '/projects/hse-evacuation-plan/thumbnail-675.webp 675w, /projects/hse-evacuation-plan/thumbnail.webp 849w',
    thumbnailSizes: '(min-width: 1280px) 675px, (min-width: 768px) 50vw, 90vw',

    // ✅ Gallery / slider mode (e-commerce style)
    heroMedia: {
      type: 'slider',
      src: '/projects/hse-evacuation-plan/hero.webp',
      images: [
        '/projects/hse-evacuation-plan/hero.webp',
        '/projects/hse-evacuation-plan/hero2.webp',
        '/projects/hse-evacuation-plan/hero2 copy.webp',
        '/projects/hse-evacuation-plan/hero2 copy 2.webp',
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

    i18n: {
      fr: {
        subtitle:
          'Un plan d evacuation pret a imprimer, concu pour une utilisation reelle en situation d urgence.',
        tags: ['HSE', 'Design securite', "Design d'information"],
        snapshot: {
          client: 'Departement HSE',
          industry: 'Sante & securite',
          projectType: "Plan d'evacuation",
          role: 'Designer graphique',
          deliverables: ["Plan d'evacuation A1"],
        },
        context: {
          clientDescription:
            'Un professionnel HSE charge de la planification de la securite dans une ferme industrielle.',
          situation: 'Seul un emplacement Google Maps et des consignes orales etaient fournis.',
          objective: 'Creer un plan d evacuation clair et lisible, adapte a une impression grand format.',
        },
        challenge: {
          overview: "Equilibrer l'echelle du site, la clarte visuelle et la lisibilite en urgence.",
          points: [
            'Grand site avec plusieurs zones',
            'Zone administrative trop petite a l echelle naturelle',
            'Informations critiques de securite a rendre immediatement claires',
          ],
        },
        responsibilities: [
          'Reconstruction du plan du site',
          'Conception de la signaletique securite',
          "Hierarchisation de l'information",
          "Optimisation pour l'impression",
        ],
        process: [
          {
            title: 'Reconstruction spatiale',
            description: 'Recreation du plan du site a partir de zero.',
            details: ['Reference Google Maps', 'Definition des zones', 'Cartographie des circulations'],
          },
          {
            title: "Optimisation de l'echelle",
            description: 'Ameliorer la lisibilite des zones critiques.',
            details: [
              'Zoom zone administrative',
              'Creation de la legende',
              'Mise en page orientee urgence',
            ],
          },
        ],
        skills: ['Design d information', 'Design oriente securite', 'Mise en page print'],
        toolsUsed: [
          { name: 'Illustrator', category: 'Design' },
          { name: 'InDesign', category: 'Print' },
        ],
        result: {
          overview: 'Un plan d evacuation clair et professionnel adapte aux contraintes reelles.',
          valuePoints: [
            "Lisibilite d'urgence amelioree",
            'Format A1 pret a imprimer',
            'Systeme securite reutilisable',
          ],
        },
      },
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

    thumbnail: '/projects/afrikote/hero.webp',

    heroMedia: {
      type: 'slider',
      src: '/projects/afrikote/hero.webp',
      images: [
        '/projects/afrikote/white-bucket-3d.webp',
        '/projects/afrikote/red-bucket-3d.webp',
        '/projects/afrikote/red-bucket-flat.webp',
        '/projects/afrikote/white-bucket-flat.webp',
        '/projects/afrikote/gabaret.webp',
        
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

    i18n: {
      fr: {
        subtitle:
          "Traduire des concepts IA en un systeme d'etiquetage industriel pret a imprimer pour une production reelle.",
        tags: ['Design packaging', 'Production print', 'Design industriel'],
        tools: ['Illustrator', 'Preparation prepress'],
        liveLabel: 'Voir sur Behance',
        snapshot: {
          client: 'Fournisseur de peinture industrielle',
          industry: 'Construction & revetements',
          projectType: 'Etiquette produit & design print',
          role: 'Designer graphique',
          deliverables: [
            'Fichier AI pret a imprimer',
            "Mise en page d'etiquette industrielle",
            'Pack prepress',
          ],
          duration: '2 semaines',
        },
        context: {
          clientDescription:
            "Un fabricant de peinture preparant une nouvelle gamme pour la distribution physique et l'affichage en magasin.",
          situation:
            'Le client a fourni deux concepts generes par IA et un gabarit technique avec des mesures exactes en millimetres pour un seau cylindrique.',
          objective:
            "Transformer les visuels conceptuels en un design a plat precis, pret pour la production, pouvant etre imprime, enroule et applique correctement sur un seau industriel.",
        },
        challenge: {
          overview:
            "Faire le lien entre le concept visuel et la production physique sur une surface cylindrique.",
          points: [
            "Maintenir la coherence visuelle lors de l'enroulement d'un design a plat sur un objet courbe",
            'Assurer la lisibilite des textes a plusieurs distances',
            "Respecter des marges d'impression strictes, les fonds perdus et les contraintes industrielles",
          ],
        },
        responsibilities: [
          'Analyse du gabarit technique',
          'Reconstruction du layout plat vers cylindre',
          'Conception du systeme de hierarchie visuelle',
          'Optimisation impression et prepress',
          'Livraison du fichier AI final',
        ],
        process: [
          {
            title: 'Analyse du gabarit',
            description:
              'Comprendre les contraintes physiques et techniques du seau et du processus d impression.',
            details: [
              'Validation des mesures en millimetres',
              'Identification des zones sures et zones mortes',
              "Mise en place des marges d'impression et fonds perdus",
            ],
          },
          {
            title: 'Reconstruction de surface',
            description:
              'Recreer la surface cylindrique en un design a plat continu.',
            details: [
              "Strategie d'alignement d'enroulement",
              'Planification de la continuite visuelle',
              'Cartographie du flux de contenu',
            ],
          },
          {
            title: "Hierarchie de l'information",
            description:
              "Structurer l'etiquette pour la clarte, l'impact et la lisibilite fonctionnelle.",
            details: [
              'Mise en avant marque et produit',
              'Placement des usages et donnees techniques',
              'Mise en page des informations reglementaires et securite',
            ],
          },
          {
            title: 'Livraison production',
            description:
              "Preparation du fichier final pour l'impression industrielle et la reutilisation.",
            details: ['Configuration couleur CMYK', 'Export a echelle 1:1', 'Pack AI pret a imprimer'],
          },
        ],
        skills: [
          'Design print industriel',
          'Systemes packaging',
          'Hierarchie visuelle',
          'Branding industriel',
        ],
        toolsUsed: [
          { name: 'Adobe Illustrator', category: 'Design' },
          { name: 'Normes prepress', category: 'Production print' },
        ],
        result: {
          overview:
            "Un systeme d'etiquetage pret a produire qui transforme des concepts IA en un produit industriel reel et fiable.",
          valuePoints: [
            "Reduction des erreurs d'impression et des risques de production",
            'Meilleure visibilite de marque en magasin et entrepot',
            "Systeme d'etiquetage reutilisable pour les futures gammes",
          ],
        },
      },
    },
  }
];
