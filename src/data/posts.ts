import type { Post } from '@/types/post';

const resolvePostI18n = (post: Post, language: string) => {
  if (!language.toLowerCase().startsWith('fr')) return post;
  const translation = post.i18n?.fr;
  if (!translation) return post;

  return {
    ...post,
    title: translation.title ?? post.title,
    excerpt: translation.excerpt ?? post.excerpt,
    content: translation.content ?? post.content,
    tags: translation.tags ?? post.tags,
    seo: {
      ...post.seo,
      ...translation.seo,
    },
  };
};

export const getLocalizedPost = (post: Post, language: string) =>
  resolvePostI18n(post, language);

export const posts: Post[] = [
  {
    id: 1,
    slug: 'performant-animations-gsap-scrolltrigger',
    title: 'Building Performant Animations with GSAP and ScrollTrigger',
    excerpt: 'Learn how to create smooth, performant scroll-triggered animations that work across devices.',
    content: `# Intro\nYour content here...`,
    category: 'web',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    publishedAt: '2025-12-05',
    readTimeMinutes: 8,
    tags: ['GSAP', 'Animation', 'JavaScript'],
    featured: true,
    seo: {
      title: 'GSAP + ScrollTrigger: Performant Animations',
      description: 'Techniques to build smooth, performant scroll-triggered animations with GSAP.',
      ogImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    },
    i18n: {
      fr: {
        title: 'Construire des animations performantes avec GSAP et ScrollTrigger',
        excerpt:
          "Apprenez a creer des animations declenchees au scroll fluides et performantes, compatibles avec tous les appareils.",
        content: '# Intro\nVotre contenu ici...',
        tags: ['GSAP', 'Animation', 'JavaScript'],
        seo: {
          title: 'GSAP + ScrollTrigger : animations performantes',
          description:
            'Techniques pour construire des animations declenchees au scroll fluides et performantes avec GSAP.',
        },
      },
    },
  },
  {
    id: 2,
    slug: 'bootstrap-vs-tailwind-which-to-learn-2026',
    title: 'Bootstrap vs Tailwind: Which CSS Framework to Learn in 2026?',
    excerpt:
      'A practical 2026 comparison of Bootstrap vs Tailwind CSS—performance, workflow, scalability, and which one to learn based on your goals.',
    content: `
  ## Introduction
  Choosing between **Bootstrap vs Tailwind** in 2026 isn’t only about styling preferences. It’s about how fast you ship, how well your UI scales, and how easily you maintain your code over time. Both frameworks are mature, widely used, and production-ready—but they solve UI problems in very different ways.

  This guide compares **Bootstrap vs Tailwind CSS** with a practical lens: real projects, real constraints, and what matters most in modern front-end work.


  ## What Is Bootstrap?
  Bootstrap is a **component-based CSS framework**. It ships with pre-designed UI components (buttons, forms, navbars, modals) and a responsive grid system that helps you build consistent interfaces quickly.

  ### Strengths of Bootstrap
  - Ready-to-use components for fast UI building
  - Predictable responsive grid and spacing conventions
  - Huge ecosystem of themes/templates
  - Easy onboarding for teams and beginners

  ### Where Bootstrap Fits Best
  - Landing pages and marketing sites
  - Internal tools and dashboards
  - Teams that want consistency by default
  - Projects that need rapid prototyping


  ## What Is Tailwind CSS?
  Tailwind is a **utility-first CSS framework**. Instead of giving you finished components, it gives you low-level utility classes (spacing, color, typography, layout) to build custom UIs directly in your markup.

  ### Strengths of Tailwind CSS
  - High control and customization without writing lots of custom CSS
  - Excellent fit for design systems
  - Great DX with React, Vue, and modern tooling
  - Optimized production CSS (removes unused classes)

  ### Where Tailwind Fits Best
  - SaaS products and long-term apps
  - Custom UI and strong branding needs
  - Component-driven development (React/Next)
  - Teams that want scalable UI patterns


  ## Bootstrap vs Tailwind: The Core Difference
  Here’s the simplest way to think about it:

  - **Bootstrap gives you a design.**
  - **Tailwind gives you the tools to design.**

  Bootstrap helps you ship fast with a familiar look. Tailwind helps you build a unique UI system that can evolve without fighting the framework.


  ## Comparison Table (Quick Decision)
  | Feature | Bootstrap | Tailwind CSS |
  |---|---|---|
  | Learning curve | Easy | Medium |
  | Speed for prototypes | Very fast | Fast (after setup) |
  | Custom design freedom | Medium | Excellent |
  | Long-term scalability | Medium | High |
  | CSS bundle optimization | Depends on setup | Excellent (purge) |
  | Best for | Standard UIs | Custom design systems |


  ## Performance & SEO in 2026
  Performance affects UX, conversion, and search rankings (Core Web Vitals). The framework you choose impacts CSS size, rendering cost, and long-term maintainability.

  ### Bootstrap Performance Notes
  Bootstrap can be efficient, but many projects ship more CSS than they need—especially if you import the full bundle without customization.

  **Good practices:**
  - Use a custom build and import only what you need
  - Avoid heavy theme overrides that create CSS bloat
  - Keep components consistent to reduce overrides

  ### Tailwind Performance Notes
  Tailwind typically produces **small production CSS** because unused utilities are removed during build. That often leads to:
  - Faster page loads
  - Better Lighthouse performance
  - Cleaner long-term styling patterns


  ## Developer Experience (DX) & Workflow
  ### Bootstrap Workflow
  Bootstrap is great when you want a familiar structure:
  - Add classes → get a working component immediately
  - Minimal decisions
  - UI consistency by default

  Bootstrap can slow down when you need a very custom design, because you start overriding existing styles repeatedly.

  ### Tailwind Workflow
  Tailwind is “build as you go”:
  - Compose utilities to build components
  - Works extremely well with React components and design systems
  - Requires more design decisions upfront

  Once you have a component library, Tailwind becomes very fast and predictable.


  ## Which Should You Learn in 2026?
  It depends on your goal.

  ### Learn Bootstrap First If
  - You’re a beginner who wants quick wins
  - You build simple websites and landing pages
  - You want stable, conventional UI fast
  - You work with many clients who don’t need custom branding

  ### Learn Tailwind First If
  - You’re building modern apps (React/Next/Vue)
  - You want strong control over UI and branding
  - You care about scalable UI systems and maintainable styling
  - You plan to work on SaaS products or complex front-ends


  ## Real-World Recommendation by Profile
  ### If You’re a Freelancer
  Tailwind often gives you a competitive advantage because you can deliver a “custom” look faster once your workflow is set—without writing lots of CSS.

  ### If You’re Joining a Team / Enterprise
  Bootstrap still shows up frequently in internal tools and corporate environments. Learning it helps you integrate quickly and ship features without redesigning everything.

  ### If You Want to Level Up in Modern Front-End
  Tailwind pairs naturally with:
  - component libraries
  - design tokens
  - headless CMS workflows
  - scalable React architecture


  ## Common Misconceptions
  ### “Tailwind makes HTML ugly”
  It can look noisy at first, but in real projects you extract repeated patterns into reusable components. The “messy HTML” argument usually disappears once you build a component system.

  ### “Bootstrap sites all look the same”
  They can—if you use defaults. With proper theming, you can build unique UIs, but it often takes more overrides than Tailwind for the same result.


  ## FAQ
  ### Is Bootstrap still worth learning in 2026?
  Yes. Bootstrap remains useful for rapid delivery, conventional UI, and enterprise/internal tools where consistency matters more than custom design.

  ### Is Tailwind CSS better for React projects?
  In many cases, yes—especially when you build reusable components and need design flexibility. Tailwind fits naturally into component-based workflows.

  ### Can I use Bootstrap and Tailwind together?
  Technically yes, but it’s rarely a good idea. Mixing frameworks can increase CSS size and introduce inconsistent styling rules.


  ## Final Verdict
  If you want the best long-term investment for modern product UI in 2026, **Tailwind CSS is usually the stronger choice**—especially for React-based work and scalable design systems.

  If your priority is shipping quickly with standard UI patterns, **Bootstrap remains a reliable and efficient option**.


  ## Next Steps
  - Build the same layout in Bootstrap and Tailwind
  - Compare speed, flexibility, and CSS output
  - Choose based on your workflow and project goals
  `,
    category: 'web',
    coverImage: '/blog/blogPost2/bootstrap-vs-tailwind.png',
    publishedAt: '2026-01-19',
    readTimeMinutes: 8,
    tags: ['Tailwind CSS', 'Bootstrap', 'CSS', 'Frontend', 'Web Dev'],
    featured: false,
    seo: {
      title: 'Bootstrap vs Tailwind: Which CSS Framework to Learn in 2026?',
      description:
        'Bootstrap vs Tailwind CSS in 2026: compare performance, workflow, scalability, and pick the best framework to learn for your frontend goals.',
      ogImage:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    },
    i18n: {
      fr: {
        title: 'Bootstrap vs Tailwind : quel framework CSS apprendre en 2026 ?',
        excerpt:
          'Comparaison pratique 2026 entre Bootstrap et Tailwind CSS : performance, workflow, scalabilite et quel choix faire selon vos objectifs.',
        content: `
  ## Introduction
  Choisir entre **Bootstrap** et **Tailwind** en 2026 ne se limite pas a une preference de style. C'est une question de vitesse de livraison, de scalabilite UI et de maintenance a long terme. Les deux frameworks sont matures et fiables, mais ils resolvent les problemes UI de facons tres differentes.

  Ce guide compare **Bootstrap** et **Tailwind CSS** avec un angle pratique : projets reels, contraintes reelles, et ce qui compte le plus en front-end moderne.


  ## Qu'est-ce que Bootstrap ?
  Bootstrap est un **framework CSS base sur des composants**. Il fournit des composants UI predefinis (boutons, formulaires, navbars, modales) et un systeme de grille responsive qui aide a construire des interfaces coherentes rapidement.

  ### Points forts de Bootstrap
  - Composants prets a l'emploi pour aller vite
  - Grille responsive et conventions d'espacement predictibles
  - Ecosysteme enorme de themes/templates
  - Onboarding facile pour les equipes et les debutants

  ### Quand Bootstrap est le meilleur choix
  - Landing pages et sites marketing
  - Outils internes et dashboards
  - Equipes qui veulent de la coherence par defaut
  - Projets qui demandent du prototypage rapide


  ## Qu'est-ce que Tailwind CSS ?
  Tailwind est un **framework CSS utility-first**. Au lieu de fournir des composants finis, il fournit des classes utilitaires (espacement, couleur, typo, layout) pour construire des UI sur mesure directement dans le markup.

  ### Points forts de Tailwind CSS
  - Controle et personnalisation eleves sans ecrire beaucoup de CSS custom
  - Excellent pour les design systems
  - Super DX avec React, Vue et les outils modernes
  - CSS optimise en production (suppression des classes non utilisees)

  ### Quand Tailwind est le meilleur choix
  - Produits SaaS et apps long terme
  - UI sur mesure et branding fort
  - Developpement par composants (React/Next)
  - Equipes qui veulent des patterns UI scalables


  ## Bootstrap vs Tailwind : la difference fondamentale
  Voici la facon la plus simple de voir la difference :

  - **Bootstrap vous donne un design.**
  - **Tailwind vous donne les outils pour designer.**

  Bootstrap aide a livrer vite avec un look familier. Tailwind aide a construire un systeme UI unique qui evolue sans se battre avec le framework.


  ## Tableau comparatif (decision rapide)
  | Feature | Bootstrap | Tailwind CSS |
  |---|---|---|
  | Courbe d'apprentissage | Facile | Moyenne |
  | Vitesse pour les prototypes | Tres rapide | Rapide (apres setup) |
  | Liberte de design | Moyenne | Excellente |
  | Scalabilite long terme | Moyenne | Elevee |
  | Optimisation du bundle CSS | Dependant du setup | Excellente (purge) |
  | Ideal pour | UI standard | Design systems custom |


  ## Performance & SEO en 2026
  La performance impacte l'UX, la conversion et le SEO (Core Web Vitals). Le framework choisi influence la taille du CSS, le cout de rendu et la maintenabilite.

  ### Notes de performance Bootstrap
  Bootstrap peut etre efficace, mais beaucoup de projets livrent plus de CSS que necessaire, surtout si le bundle complet est importe sans personnalisation.

  **Bonnes pratiques :**
  - Utiliser un build custom et n'importer que ce qui est utile
  - Eviter les overrides lourds qui gonflent le CSS
  - Garder des composants coherents pour limiter les overrides

  ### Notes de performance Tailwind
  Tailwind genere en general un **CSS production leger** car les classes non utilisees sont supprimees. Cela implique :
  - Des chargements plus rapides
  - De meilleurs scores Lighthouse
  - Des patterns de style plus propres a long terme


  ## Developer Experience (DX) & Workflow
  ### Workflow Bootstrap
  Bootstrap est parfait quand vous voulez une structure familiere :
  - Ajoutez des classes -> vous avez un composant fonctionnel
  - Peu de decisions a prendre
  - Coherence UI par defaut

  Bootstrap peut ralentir si vous avez besoin d'un design tres specifique, car vous finissez par surcharger les styles existants.

  ### Workflow Tailwind
  Tailwind est une logique \"build as you go\" :
  - Composer des utilitaires pour creer des composants
  - Excellent avec React et les design systems
  - Demande plus de decisions design au depart

  Une fois votre librairie de composants en place, Tailwind devient tres rapide et previsible.


  ## Que faut-il apprendre en 2026 ?
  Cela depend de votre objectif.

  ### Apprendre Bootstrap en premier si
  - Vous debutez et voulez des resultats rapides
  - Vous construisez des sites simples et des landing pages
  - Vous voulez une UI stable et classique rapidement
  - Vous travaillez avec des clients qui n'ont pas besoin d'un branding sur mesure

  ### Apprendre Tailwind en premier si
  - Vous construisez des apps modernes (React/Next/Vue)
  - Vous voulez un controle total sur l'UI et le branding
  - Vous cherchez des systemes UI scalables et faciles a maintenir
  - Vous visez des produits SaaS ou des front-ends complexes


  ## Recommandation par profil
  ### Si vous etes freelance
  Tailwind donne souvent un avantage competitif : vous livrez un look custom plus vite une fois le workflow en place, sans ecrire beaucoup de CSS.

  ### Si vous rejoignez une equipe / entreprise
  Bootstrap reste tres present dans les outils internes et environnements corporate. L'apprendre aide a s'integrer vite et a livrer sans tout redesigner.

  ### Si vous voulez monter en niveau en front-end moderne
  Tailwind se marie naturellement avec :
  - les librairies de composants
  - les design tokens
  - les workflows headless CMS
  - les architectures React scalables


  ## Idees recues
  ### \"Tailwind rend le HTML moche\"
  Au debut cela semble charge, mais dans les projets reels vous factorisez les patterns dans des composants reutilisables. L'argument du \"HTML sale\" disparait vite.

  ### \"Les sites Bootstrap se ressemblent tous\"
  C'est vrai si vous utilisez les defaults. Avec un theming correct, vous pouvez construire des UI uniques, mais cela demande souvent plus d'overrides que Tailwind pour un resultat similaire.


  ## FAQ
  ### Bootstrap vaut-il encore le coup en 2026 ?
  Oui. Bootstrap reste utile pour livrer vite, avec une UI conventionnelle, surtout dans les outils internes ou l'on privilegie la coherence.

  ### Tailwind CSS est-il meilleur pour les projets React ?
  Souvent oui, surtout si vous construisez des composants reutilisables et avez besoin de flexibilite design. Tailwind s'integre naturellement aux workflows par composants.

  ### Peut-on utiliser Bootstrap et Tailwind ensemble ?
  Techniquement oui, mais c'est rarement une bonne idee. Melanger les frameworks peut grossir le CSS et creer des regles incoherentes.


  ## Verdict final
  Si vous cherchez le meilleur investissement long terme pour une UI produit moderne en 2026, **Tailwind CSS est souvent le meilleur choix** — surtout pour les projets React et les design systems scalables.

  Si votre priorite est de livrer vite avec des patterns UI standards, **Bootstrap reste une option fiable et efficace**.


  ## Prochaines etapes
  - Construire la meme mise en page avec Bootstrap et Tailwind
  - Comparer vitesse, flexibilite et poids du CSS
  - Choisir selon votre workflow et vos objectifs projet
  `,
        tags: ['Tailwind CSS', 'Bootstrap', 'CSS', 'Frontend', 'Web Dev'],
        seo: {
          title: 'Bootstrap vs Tailwind : quel framework CSS apprendre en 2026 ?',
          description:
            'Bootstrap vs Tailwind CSS en 2026 : performance, workflow, scalabilite et choix selon vos objectifs front-end.',
        },
      },
    }
  }

];
