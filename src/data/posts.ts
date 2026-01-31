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
  //===================================
  //=========== Post (01) =============
  //===================================
  {
    id: 1,
    slug: 'performant-animations-gsap-scrolltrigger',
    title: 'Building Performant Animations with GSAP and ScrollTrigger',
    excerpt: 'Learn how to create smooth, performant scroll-triggered animations that work across devices.',
    content: `
      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Introduction</h2>

      <p class="mb-4">
        Smooth animation is one of the fastest ways to make a UI feel premium — but it’s also one of the easiest ways to destroy performance.
        In 2026, users expect motion that feels natural, responsive, and lightweight across mobile, desktop, and low-power devices.
      </p>

      <p class="mb-4">
        In this guide, you’ll learn how to build <strong>performant scroll-driven animations</strong> using
        <strong>GSAP</strong> and <strong>ScrollTrigger</strong> — with a focus on real-world constraints: CPU/GPU limits, layout stability,
        accessibility, and avoiding “jank”.
      </p>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Why GSAP + ScrollTrigger?</h2>

      <p class="mb-4">
        GSAP is a professional animation engine designed for reliability and control.
        ScrollTrigger adds a powerful layer: it lets you synchronize animations with scroll position
        (start/end points, scrub, pin, snapping, callbacks, and more) while keeping things predictable.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">When it’s a great fit</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Landing pages where motion supports storytelling and conversions</li>
        <li>Portfolios that need “premium feel” without heavy video assets</li>
        <li>Product pages with scroll-based reveals and section pinning</li>
        <li>Micro-interactions that must stay consistent across browsers</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">The #1 Rule: Animate the Right Properties</h2>

      <p class="mb-4">
        Performance starts with what you animate. Some CSS properties force the browser to do expensive work
        (layout + paint) every frame. Others are GPU-friendly.
      </p>

      <div class="overflow-x-auto my-6 rounded-xl border border-border">
        <table class="w-full min-w-[720px] border-collapse text-sm">
          <thead class="bg-muted/60">
            <tr>
              <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Property</th>
              <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Performance</th>
              <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="px-4 py-2 border-2"><strong>transform</strong> (translate/scale/rotate)</td>
              <td class="px-4 py-2 border-2">Best</td>
              <td class="px-4 py-2 border-2">GPU-accelerated, avoids layout recalculation</td>
            </tr>
            <tr>
              <td class="px-4 py-2 border-2"><strong>opacity</strong></td>
              <td class="px-4 py-2 border-2">Best</td>
              <td class="px-4 py-2 border-2">Cheap to composite; rarely triggers layout</td>
            </tr>
            <tr>
              <td class="px-4 py-2 border-2">top/left/width/height</td>
              <td class="px-4 py-2 border-2">Avoid</td>
              <td class="px-4 py-2 border-2">Triggers layout + paint, causes jank</td>
            </tr>
            <tr>
              <td class="px-4 py-2 border-2">box-shadow / filter (heavy)</td>
              <td class="px-4 py-2 border-2">Careful</td>
              <td class="px-4 py-2 border-2">Can be expensive on mobile GPUs</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Practical takeaway</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Prefer <strong>transform + opacity</strong> for 90% of UI motion</li>
        <li>Use pinning and scrubbing carefully (they can be great, but easy to abuse)</li>
        <li>Keep effects like blur/glow subtle, especially on mobile</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">ScrollTrigger Architecture: Don’t Animate Everything</h2>

      <p class="mb-4">
        A common beginner mistake is creating dozens of scroll triggers for small elements.
        The result: more event work, more measurements, more layout checks.
        Instead, think in <strong>sections</strong> and animate groups.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">A scalable pattern</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>One trigger per section</li>
        <li>Animate a timeline containing multiple elements</li>
        <li>Use class selectors for repeated patterns (cards, headings, lists)</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Use Timelines for Control (and Less Code)</h2>

      <p class="mb-4">
        Timelines are the cleanest way to choreograph multiple animations.
        They are easier to optimize because you control sequencing and easing in one place.
      </p>

      <div class="bg-muted/40 border border-border rounded-xl p-4 my-6 overflow-x-auto">
        <pre class="text-sm text-foreground"><code>// Example concept (pseudo): build once, play on scroll
      // gsap.timeline({ scrollTrigger: { ... } })
      //   .from(".title", { y: 30, opacity: 0 })
      //   .from(".card", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.2");</code></pre>
      </div>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Performance benefits</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Fewer triggers, fewer measurements</li>
        <li>Predictable animation state</li>
        <li>Cleaner debugging and maintenance</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Avoid Layout Thrashing</h2>

      <p class="mb-4">
        Scroll animations often break when layout changes after images load, fonts swap, or components hydrate.
        The fix is not “more code” — it’s designing for stability.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Stability checklist</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Give images fixed aspect ratios to prevent layout shifts</li>
        <li>Use consistent spacing to avoid “jumping” triggers</li>
        <li>Call refresh when needed after dynamic content updates</li>
        <li>Prefer CSS for simple hover effects, GSAP for narrative motion</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Mobile Performance: The Reality Check</h2>

      <p class="mb-4">
        The same animation can be smooth on desktop and laggy on mid-range phones.
        Your goal is not “maximum motion”, it’s <strong>maximum clarity</strong> with minimal cost.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Mobile-friendly practices</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Reduce the number of simultaneous animated elements</li>
        <li>Avoid large blurred layers behind everything</li>
        <li>Prefer shorter timelines and fewer pinned sections</li>
        <li>Make animation optional for users who prefer reduced motion</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Accessibility: Respect Reduced Motion</h2>

      <p class="mb-4">
        Some users experience discomfort with motion. Supporting reduced motion is not optional in serious UI work —
        it’s part of a professional front-end.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Simple rule</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>If <strong>prefers-reduced-motion</strong> is enabled, limit or disable scroll animations</li>
        <li>Keep content readable without animation</li>
        <li>Never hide essential information behind motion-only interaction</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Debugging & Optimization Workflow</h2>

      <p class="mb-4">
        When something feels off, don’t guess. Measure and isolate.
        Performance work is about reducing moving parts until the page feels stable.
      </p>

      <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">A reliable process</h3>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Start with 1 section animation and validate on mobile</li>
        <li>Add one effect at a time (pin, scrub, stagger)</li>
        <li>Remove expensive visual layers (blur, huge shadows) if FPS drops</li>
        <li>Keep your ScrollTrigger count low and purposeful</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Final Verdict</h2>

      <p class="mb-4">
        GSAP + ScrollTrigger is one of the most reliable ways to build scroll-based animation systems in modern web UI —
        <strong>if you treat performance as a design constraint</strong>.
      </p>

      <p class="mb-4">
        Animate transforms and opacity, structure motion by sections, keep triggers intentional,
        and respect accessibility. Done right, your UI will feel premium without sacrificing speed.
      </p>

      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Next Steps</h2>
      <ul class="list-disc list-inside space-y-2 mb-6">
        <li>Pick one page section and animate it with a single timeline</li>
        <li>Test on a real phone (not just desktop DevTools)</li>
        <li>Add reduced-motion support before shipping</li>
        <li>Iterate based on real user behavior and performance metrics</li>
      </ul>
    `,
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
        content: `
          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Introduction</h2>

          <p class="mb-4">
            Une animation fluide est l’un des moyens les plus rapides de rendre une interface “premium” — mais c’est aussi
            l’un des moyens les plus simples de détruire les performances.
            En 2026, les utilisateurs attendent une motion naturelle, réactive et légère sur mobile, desktop et appareils modestes.
          </p>

          <p class="mb-4">
            Dans ce guide, tu vas apprendre à créer des <strong>animations déclenchées au scroll</strong> avec
            <strong>GSAP</strong> et <strong>ScrollTrigger</strong>, avec une approche très “terrain” :
            limites CPU/GPU, stabilité du layout, accessibilité, et surtout comment éviter le “jank”.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Pourquoi GSAP + ScrollTrigger ?</h2>

          <p class="mb-4">
            GSAP est un moteur d’animation professionnel, fiable et très contrôlable.
            ScrollTrigger ajoute une couche puissante : synchroniser l’animation avec la position de scroll
            (start/end, scrub, pin, snap, callbacks, etc.) tout en restant prévisible.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Quand c’est un excellent choix</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Landing pages où la motion sert le storytelling et la conversion</li>
            <li>Portfolios qui veulent un effet premium sans assets vidéo lourds</li>
            <li>Pages produit avec des reveals au scroll et du pinning</li>
            <li>Micro-interactions qui doivent rester consistantes sur tous les navigateurs</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">La règle n°1 : animer les bonnes propriétés</h2>

          <p class="mb-4">
            La performance commence par ce que tu animes. Certaines propriétés CSS obligent le navigateur à faire un travail coûteux
            (layout + paint) à chaque frame. D’autres sont “GPU-friendly”.
          </p>

          <div class="overflow-x-auto my-6 rounded-xl border border-border">
            <table class="w-full min-w-[720px] border-collapse text-sm">
              <thead class="bg-muted/60">
                <tr>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Propriété</th>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Performance</th>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Pourquoi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="px-4 py-2 border-2"><strong>transform</strong> (translate/scale/rotate)</td>
                  <td class="px-4 py-2 border-2">Top</td>
                  <td class="px-4 py-2 border-2">Accélération GPU, évite les recalculs de layout</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2"><strong>opacity</strong></td>
                  <td class="px-4 py-2 border-2">Top</td>
                  <td class="px-4 py-2 border-2">Peu coûteux, généralement sans layout</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">top/left/width/height</td>
                  <td class="px-4 py-2 border-2">À éviter</td>
                  <td class="px-4 py-2 border-2">Déclenche layout + paint → saccades</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">box-shadow / filter (lourd)</td>
                  <td class="px-4 py-2 border-2">Prudence</td>
                  <td class="px-4 py-2 border-2">Peut être cher sur les GPU mobiles</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Conclusion pratique</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Privilégie <strong>transform + opacity</strong> pour 90% des animations UI</li>
            <li>Utilise le pinning et le scrub avec intention (facile à surcharger)</li>
            <li>Garde blur/glow subtils, surtout sur mobile</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Architecture ScrollTrigger : ne pas tout animer</h2>

          <p class="mb-4">
            Erreur classique : créer des dizaines de ScrollTriggers pour chaque petit élément.
            Résultat : plus de mesures, plus de calculs, plus d’instabilité.
            Pense plutôt en <strong>sections</strong> et anime par groupes.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Un pattern scalable</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Un trigger par section</li>
            <li>Une timeline qui anime plusieurs éléments</li>
            <li>Des sélecteurs de classes pour les patterns répétés (cards, titres, listes)</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Utilise les timelines pour le contrôle (et moins de code)</h2>

          <p class="mb-4">
            Les timelines sont la meilleure façon de chorégraphier plusieurs animations.
            Elles sont plus faciles à optimiser car tu contrôles séquence et easing au même endroit.
          </p>

          <div class="bg-muted/40 border border-border rounded-xl p-4 my-6 overflow-x-auto">
            <pre class="text-sm text-foreground"><code>// Exemple conceptuel (pseudo) : construire une fois, jouer au scroll
          // gsap.timeline({ scrollTrigger: { ... } })
          //   .from(".title", { y: 30, opacity: 0 })
          //   .from(".card", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.2");</code></pre>
          </div>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Bénéfices performance</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Moins de triggers, moins de mesures</li>
            <li>États d’animation plus prévisibles</li>
            <li>Debug et maintenance beaucoup plus propres</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Évite les “layout shifts”</h2>

          <p class="mb-4">
            Les animations au scroll se cassent souvent quand le layout change :
            images qui chargent tard, polices qui se remplacent, composants qui hydratent.
            La solution n’est pas “plus de code” — c’est une UI stable.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Checklist de stabilité</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Donne des ratios fixes aux images (évite les sauts)</li>
            <li>Garde des espacements cohérents entre sections</li>
            <li>Déclenche un refresh si ton contenu est dynamique</li>
            <li>Garde CSS pour les hover simples, GSAP pour le storytelling</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Mobile : le test de vérité</h2>

          <p class="mb-4">
            Une animation peut être parfaite sur desktop et “laggy” sur un téléphone moyen.
            Ton objectif n’est pas “plus de motion”, mais <strong>plus de clarté</strong> pour un coût minimal.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Bonnes pratiques mobile</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Réduis le nombre d’éléments animés en même temps</li>
            <li>Évite les énormes layers floutés derrière tout</li>
            <li>Limite le nombre de sections pinnées</li>
            <li>Prévois une version allégée si l’utilisateur préfère moins de motion</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Accessibilité : respecter “reduced motion”</h2>

          <p class="mb-4">
            Certains utilisateurs peuvent ressentir un inconfort avec la motion.
            Supporter “reduced motion” fait partie d’un front-end professionnel.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Règle simple</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Si <strong>prefers-reduced-motion</strong> est activé, limite ou désactive les animations au scroll</li>
            <li>Le contenu doit rester lisible même sans animation</li>
            <li>Ne cache jamais une info essentielle derrière une interaction “motion only”</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Debug & optimisation : une méthode fiable</h2>

          <p class="mb-4">
            Si quelque chose “ne marche pas”, ne devine pas : isole, mesure, simplifie.
            L’optimisation consiste à réduire les pièces mobiles jusqu’à stabilité totale.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Process recommandé</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Commence par 1 section animée et teste sur mobile réel</li>
            <li>Ajoute les effets un par un (pin, scrub, stagger)</li>
            <li>Retire blur/shadows lourds si le FPS chute</li>
            <li>Garde un nombre de ScrollTriggers bas et intentionnel</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Verdict final</h2>

          <p class="mb-4">
            GSAP + ScrollTrigger est l’un des moyens les plus fiables pour créer des animations au scroll en web moderne —
            <strong>à condition de traiter la performance comme une contrainte de design</strong>.
          </p>

          <p class="mb-4">
            Anime transform/opacity, structure la motion par sections, garde des triggers utiles,
            et respecte l’accessibilité. Résultat : une UI premium sans sacrifier la vitesse.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Prochaines étapes</h2>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Choisis une section et anime-la avec une seule timeline</li>
            <li>Teste sur un vrai téléphone (pas seulement DevTools)</li>
            <li>Ajoute “reduced motion” avant de publier</li>
            <li>Itère selon les performances et les comportements réels</li>
          </ul>
        `,
        tags: ['GSAP', 'Animation', 'JavaScript'],
        seo: {
          title: 'GSAP + ScrollTrigger : animations performantes',
          description:
            'Techniques pour construire des animations declenchees au scroll fluides et performantes avec GSAP.',
        },
      },
    },
  },
  //===================================
  //=========== Post (02) =============
  //===================================
  {
    id: 2,
    slug: 'bootstrap-vs-tailwind-which-to-learn-2026',
    title: 'Bootstrap vs Tailwind: Which CSS Framework to Learn in 2026?',
    excerpt:
      'A practical 2026 comparison of Bootstrap vs Tailwind CSS—performance, workflow, scalability, and which one to learn based on your goals.',
    content: `
      <h2 class="text-2xl font-bold text-white mt-8 mb-4">Introduction</h2>
        <p class="mb-4">
          Choosing between <strong>Bootstrap vs Tailwind</strong> in 2026 isn’t only about styling preferences.
          It’s about how fast you ship, how well your UI scales, and how easily you maintain your code over time.
          Both frameworks are mature, widely used, and production-ready—but they solve UI problems in very different ways.
        </p>
        <p class="mb-4">
          This guide compares <strong>Bootstrap vs Tailwind</strong> with a practical lens: real projects, real constraints,
          and what matters most in modern front-end work.
        </p>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">What Is Bootstrap?</h2>
        <p class="mb-4">
          Bootstrap is a <strong>component-based CSS framework</strong>. It ships with pre-designed UI components
          (buttons, forms, navbars, modals) and a responsive grid system that helps you build consistent interfaces quickly.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Strengths of Bootstrap</h3>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li class="ml-4">Ready-to-use components for fast UI building</li>
          <li class="ml-4">Predictable responsive grid and spacing conventions</li>
          <li class="ml-4">Huge ecosystem of themes/templates</li>
          <li class="ml-4">Easy onboarding for teams and beginners</li>
        </ul>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Where Bootstrap Fits Best</h3>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li class="ml-4">Landing pages and marketing sites</li>
          <li class="ml-4">Internal tools and dashboards</li>
          <li class="ml-4">Teams that want consistency by default</li>
          <li class="ml-4">Projects that need rapid prototyping</li>
        </ul>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">What Is Tailwind CSS?</h2>
        <p class="mb-4">
          Tailwind is a <strong>utility-first CSS framework</strong>. Instead of giving you finished components,
          it gives you low-level utility classes (spacing, color, typography, layout) to build custom UIs directly in your markup.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Strengths of Tailwind CSS</h3>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>High control and customization without writing lots of custom CSS</li>
          <li>Excellent fit for design systems</li>
          <li>Great developer experience with React, Vue, and modern tooling</li>
          <li>Optimized production CSS (removes unused classes)</li>
        </ul>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Where Tailwind Fits Best</h3>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>SaaS products and long-term apps</li>
          <li>Custom UI and strong branding needs</li>
          <li>Component-driven development (React/Next)</li>
          <li>Teams that want scalable UI patterns</li>
        </ul>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Bootstrap vs Tailwind: The Core Difference</h2>
        <p class="mb-4">Here’s the simplest way to think about it:</p>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li><strong>Bootstrap gives you a design.</strong></li>
          <li><strong>Tailwind gives you the tools to design.</strong></li>
        </ul>
        <p class="mb-4">
          Bootstrap helps you ship fast with a familiar look. Tailwind helps you build a unique UI system
          that can evolve without fighting the framework.
        </p>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Comparison Table (Quick Decision)</h2>
        <div class="overflow-x-auto my-6 rounded-xl border border-border">
          <table class="w-full min-w-[640px] border-collapse text-sm">
            <thead class="bg-muted/60">
              <tr>
                <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Feature</th>
                <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Bootstrap</th>
                <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Tailwind CSS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="px-4 py-2 border-2">Learning curve</td>
                <td class="px-4 py-2 border-2">Easy</td>
                <td class="px-4 py-2 border-2">Medium</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-2">Speed for prototypes</td>
                <td class="px-4 py-2 border-2">Very fast</td>
                <td class="px-4 py-2 border-2">Fast (after setup)</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-2">Custom design freedom</td>
                <td class="px-4 py-2 border-2">Medium</td>
                <td class="px-4 py-2 border-2">Excellent</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-2">Long-term scalability</td>
                <td class="px-4 py-2 border-2">Medium</td>
                <td class="px-4 py-2 border-2">High</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-2">CSS bundle optimization</td>
                <td class="px-4 py-2 border-2">Depends on setup</td>
                <td class="px-4 py-2 border-2">Excellent (purge)</td>
              </tr>
              <tr>
                <td class="px-4 py-2 border-2">Best for</td>
                <td class="px-4 py-2 border-2">Standard UIs</td>
                <td class="px-4 py-2 border-2">Custom design systems</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Performance & SEO in 2026</h2>
        <p class="mb-4">
          Performance affects UX, conversion, and search rankings (Core Web Vitals).
          The framework you choose impacts CSS size, rendering cost, and long-term maintainability.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Bootstrap Performance Notes</h3>
        <p class="mb-4">
          Bootstrap can be efficient, but many projects ship more CSS than they need—especially if you import the full bundle without customization.
        </p>
        <p class="mb-4"><strong>Good practices:</strong></p>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>Use a custom build and import only what you need</li>
          <li>Avoid heavy theme overrides that create CSS bloat</li>
          <li>Keep components consistent to reduce overrides</li>
        </ul>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Tailwind Performance Notes</h3>
        <p class="mb-4">
          Tailwind typically produces <strong>small production CSS</strong> because unused utilities are removed during build.
          That often leads to:
        </p>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>Faster page loads</li>
          <li>Better Lighthouse performance</li>
          <li>Cleaner long-term styling patterns</li>
        </ul>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Developer Experience (DX) & Workflow</h2>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Bootstrap Workflow</h3>
        <p class="mb-4">Bootstrap is great when you want a familiar structure:</p>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>Add classes → get a working component immediately</li>
          <li>Minimal decisions</li>
          <li>UI consistency by default</li>
        </ul>
        <p class="mb-4">
          Bootstrap can slow down when you need a very custom design, because you start overriding existing styles repeatedly.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Tailwind Workflow</h3>
        <p class="mb-4">Tailwind is “build as you go”:</p>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>Compose utilities to build components</li>
          <li>Works extremely well with React components and design systems</li>
          <li>Requires more design decisions upfront</li>
        </ul>
        <p class="mb-4">Once you have a component library, Tailwind becomes very fast and predictable.</p>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Which Should You Learn in 2026?</h2>
        <p class="mb-4">It depends on your goal.</p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Learn Bootstrap First If</h3>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>You’re a beginner who wants quick wins</li>
          <li>You build simple websites and landing pages</li>
          <li>You want stable, conventional UI fast</li>
          <li>You work with many clients who don’t need custom branding</li>
        </ul>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Learn Tailwind First If</h3>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>You’re building modern apps (React/Next/Vue)</li>
          <li>You want strong control over UI and branding</li>
          <li>You care about scalable UI systems and maintainable styling</li>
          <li>You plan to work on SaaS products or complex front-ends</li>
        </ul>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Real-World Recommendation by Profile</h2>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">If You’re a Freelancer</h3>
        <p class="mb-4">
          Tailwind often gives you a competitive advantage because you can deliver a “custom” look faster once your workflow is set—without writing lots of CSS.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">If You’re Joining a Team / Enterprise</h3>
        <p class="mb-4">
          Bootstrap still shows up frequently in internal tools and corporate environments.
          Learning it helps you integrate quickly and ship features without redesigning everything.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">If You Want to Level Up in Modern Front-End</h3>
        <p class="mb-4">Tailwind pairs naturally with:</p>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>Component libraries</li>
          <li>Design tokens</li>
          <li>Headless CMS workflows</li>
          <li>Scalable React architecture</li>
        </ul>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Common Misconceptions</h2>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">“Tailwind makes HTML ugly”</h3>
        <p class="mb-4">
          It can look noisy at first, but in real projects you extract repeated patterns into reusable components.
          The “messy HTML” argument usually disappears once you build a component system.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">“Bootstrap sites all look the same”</h3>
        <p class="mb-4">
          They can—if you use defaults. With proper theming, you can build unique UIs,
          but it often takes more overrides than Tailwind for the same result.
        </p>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">FAQ</h2>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Is Bootstrap still worth learning in 2026?</h3>
        <p class="mb-4">
          Yes. Bootstrap remains useful for rapid delivery, conventional UI, and enterprise/internal tools where consistency matters more than custom design.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Is Tailwind CSS better for React projects?</h3>
        <p class="mb-4">
          In many cases, yes—especially when you build reusable components and need design flexibility.
          Tailwind fits naturally into component-based workflows.
        </p>

        <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Can I use Bootstrap and Tailwind together?</h3>
        <p class="mb-4">
          Technically yes, but it’s rarely a good idea.
          Mixing frameworks can increase CSS size and introduce inconsistent styling rules.
        </p>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Final Verdict</h2>
        <p class="mb-4">
          If you want the best long-term investment for modern product UI in 2026,
          <strong>Tailwind CSS is usually the stronger choice</strong>—especially for React-based work and scalable design systems.
        </p>
        <p class="mb-4">
          If your priority is shipping quickly with standard UI patterns,
          <strong>Bootstrap remains a reliable and efficient option</strong>.
        </p>

        <h2 class="text-2xl font-bold text-white mt-8 mb-4">Next Steps</h2>
        <ul class="list-disc list-inside space-y-2 mb-6">
          <li>Build the same layout in Bootstrap and Tailwind</li>
          <li>Compare speed, flexibility, and CSS output</li>
          <li>Choose based on your workflow and project goals</li>
        </ul>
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
          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Introduction</h2>

          <p class="mb-4">
            Choisir entre <strong>Bootstrap</strong> et <strong>Tailwind</strong> en 2026 ne se limite pas à une préférence de style.
            C’est une question de vitesse de livraison, de scalabilité de l’UI et de maintenance à long terme.
            Les deux frameworks sont matures, fiables et prêts pour la production — mais ils résolvent les problèmes d’interface de façons très différentes.
          </p>

          <p class="mb-4">
            Ce guide compare <strong>Bootstrap</strong> et <strong>Tailwind CSS</strong> avec un angle pratique :
            projets réels, contraintes réelles, et ce qui compte vraiment en front-end moderne.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Qu’est-ce que Bootstrap ?</h2>

          <p class="mb-4">
            Bootstrap est un <strong>framework CSS basé sur des composants</strong>.
            Il fournit des composants UI prédéfinis (boutons, formulaires, navbars, modales)
            ainsi qu’un système de grille responsive qui permet de construire rapidement des interfaces cohérentes.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Points forts de Bootstrap</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li class="ml-4">Composants prêts à l’emploi pour aller vite</li>
            <li class="ml-4">Grille responsive et conventions d’espacement prévisibles</li>
            <li class="ml-4">Écosystème énorme de thèmes et templates</li>
            <li class="ml-4">Onboarding facile pour les équipes et les débutants</li>
          </ul>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Quand Bootstrap est le meilleur choix</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li class="ml-4">Landing pages et sites marketing</li>
            <li class="ml-4">Outils internes et dashboards</li>
            <li class="ml-4">Équipes qui veulent de la cohérence par défaut</li>
            <li class="ml-4">Projets nécessitant du prototypage rapide</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Qu’est-ce que Tailwind CSS ?</h2>

          <p class="mb-4">
            Tailwind est un <strong>framework CSS utility-first</strong>.
            Au lieu de fournir des composants finis, il fournit des classes utilitaires
            (espacement, couleur, typographie, layout) pour construire des interfaces sur mesure
            directement dans le markup.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Points forts de Tailwind CSS</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Contrôle et personnalisation élevés sans écrire beaucoup de CSS custom</li>
            <li>Excellent pour les design systems</li>
            <li>Très bonne expérience développeur avec React, Vue et les outils modernes</li>
            <li>CSS optimisé en production (suppression des classes non utilisées)</li>
          </ul>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Quand Tailwind est le meilleur choix</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Produits SaaS et applications long terme</li>
            <li>UI sur mesure et branding fort</li>
            <li>Développement par composants (React / Next)</li>
            <li>Équipes cherchant des patterns UI scalables</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Bootstrap vs Tailwind : la différence fondamentale</h2>

          <p class="mb-4">Voici la façon la plus simple de comprendre la différence :</p>

          <ul class="list-disc list-inside space-y-2 mb-6">
            <li><strong>Bootstrap vous donne un design.</strong></li>
            <li><strong>Tailwind vous donne les outils pour designer.</strong></li>
          </ul>

          <p class="mb-4">
            Bootstrap aide à livrer vite avec un look familier.
            Tailwind aide à construire un système UI unique qui peut évoluer sans se battre avec le framework.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Tableau comparatif (décision rapide)</h2>

          <div class="overflow-x-auto my-6 rounded-xl border border-border">
            <table class="w-full min-w-[640px] border-collapse text-sm">
              <thead class="bg-muted/60">
                <tr>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Fonctionnalité</th>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Bootstrap</th>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Tailwind CSS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="px-4 py-2 border-2">Courbe d’apprentissage</td>
                  <td class="px-4 py-2 border-2">Facile</td>
                  <td class="px-4 py-2 border-2">Moyenne</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">Vitesse pour les prototypes</td>
                  <td class="px-4 py-2 border-2">Très rapide</td>
                  <td class="px-4 py-2 border-2">Rapide (après setup)</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">Liberté de design</td>
                  <td class="px-4 py-2 border-2">Moyenne</td>
                  <td class="px-4 py-2 border-2">Excellente</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">Scalabilité long terme</td>
                  <td class="px-4 py-2 border-2">Moyenne</td>
                  <td class="px-4 py-2 border-2">Élevée</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">Optimisation du bundle CSS</td>
                  <td class="px-4 py-2 border-2">Dépend du setup</td>
                  <td class="px-4 py-2 border-2">Excellente (purge)</td>
                </tr>
                <tr>
                  <td class="px-4 py-2 border-2">Idéal pour</td>
                  <td class="px-4 py-2 border-2">UI standards</td>
                  <td class="px-4 py-2 border-2">Design systems custom</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Performance & SEO en 2026</h2>

          <p class="mb-4">
            La performance impacte l’UX, la conversion et le SEO (Core Web Vitals).
            Le framework choisi influence la taille du CSS, le coût de rendu et la maintenabilité à long terme.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Notes de performance Bootstrap</h3>

          <p class="mb-4">
            Bootstrap peut être efficace, mais beaucoup de projets livrent plus de CSS que nécessaire —
            surtout si le bundle complet est importé sans personnalisation.
          </p>

          <p class="mb-4"><strong>Bonnes pratiques :</strong></p>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Utiliser un build custom et n’importer que ce qui est utile</li>
            <li>Éviter les overrides lourds qui gonflent le CSS</li>
            <li>Garder des composants cohérents pour limiter les surcharges</li>
          </ul>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Notes de performance Tailwind</h3>

          <p class="mb-4">
            Tailwind génère généralement un <strong>CSS de production léger</strong>
            car les classes non utilisées sont supprimées lors du build. Cela entraîne :
          </p>

          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Des temps de chargement plus rapides</li>
            <li>De meilleurs scores Lighthouse</li>
            <li>Des patterns de style plus propres à long terme</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Developer Experience (DX) & Workflow</h2>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Workflow Bootstrap</h3>

          <p class="mb-4">Bootstrap est idéal quand vous voulez une structure familière :</p>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Ajoutez des classes → vous obtenez un composant fonctionnel immédiatement</li>
            <li>Peu de décisions à prendre</li>
            <li>Coherence UI par défaut</li>
          </ul>

          <p class="mb-4">
            Bootstrap peut ralentir lorsque vous avez besoin d’un design très spécifique,
            car vous finissez par surcharger les styles existants.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Workflow Tailwind</h3>

          <p class="mb-4">Tailwind fonctionne en mode “build as you go” :</p>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Composer des utilitaires pour créer des composants</li>
            <li>Excellent avec React et les design systems</li>
            <li>Demande plus de décisions design au départ</li>
          </ul>

          <p class="mb-4">
            Une fois votre librairie de composants en place, Tailwind devient très rapide et prévisible.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Que faut-il apprendre en 2026 ?</h2>

          <p class="mb-4">Cela dépend de votre objectif.</p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Apprendre Bootstrap en premier si</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Vous débutez et voulez des résultats rapides</li>
            <li>Vous construisez des sites simples et des landing pages</li>
            <li>Vous voulez une UI stable et classique rapidement</li>
            <li>Vous travaillez avec des clients qui n’ont pas besoin d’un branding sur mesure</li>
          </ul>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Apprendre Tailwind en premier si</h3>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Vous construisez des apps modernes (React / Next / Vue)</li>
            <li>Vous voulez un contrôle total sur l’UI et le branding</li>
            <li>Vous cherchez des systèmes UI scalables et maintenables</li>
            <li>Vous visez des produits SaaS ou des front-ends complexes</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Recommandation par profil</h2>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Si vous êtes freelance</h3>
          <p class="mb-4">
            Tailwind donne souvent un avantage compétitif :
            vous livrez un look custom plus vite une fois votre workflow en place,
            sans écrire beaucoup de CSS.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Si vous rejoignez une équipe / entreprise</h3>
          <p class="mb-4">
            Bootstrap reste très présent dans les outils internes et les environnements corporate.
            L’apprendre aide à s’intégrer rapidement et à livrer sans tout redessiner.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Si vous voulez monter en niveau en front-end moderne</h3>
          <p class="mb-4">Tailwind se marie naturellement avec :</p>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Les librairies de composants</li>
            <li>Les design tokens</li>
            <li>Les workflows headless CMS</li>
            <li>Les architectures React scalables</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Idées reçues</h2>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">“Tailwind rend le HTML moche”</h3>
          <p class="mb-4">
            Au début, cela peut sembler chargé, mais dans les projets réels,
            vous factorisez les patterns dans des composants réutilisables.
            L’argument du “HTML sale” disparaît rapidement.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">“Les sites Bootstrap se ressemblent tous”</h3>
          <p class="mb-4">
            C’est vrai si vous utilisez les styles par défaut.
            Avec un bon theming, vous pouvez créer des UI uniques,
            mais cela demande souvent plus d’overrides que Tailwind pour un résultat similaire.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">FAQ</h2>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Bootstrap vaut-il encore le coup en 2026 ?</h3>
          <p class="mb-4">
            Oui. Bootstrap reste utile pour livrer rapidement avec une UI conventionnelle,
            notamment dans les outils internes où la cohérence est prioritaire.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Tailwind CSS est-il meilleur pour les projets React ?</h3>
          <p class="mb-4">
            Souvent oui, surtout si vous construisez des composants réutilisables
            et avez besoin de flexibilité design. Tailwind s’intègre naturellement
            aux workflows par composants.
          </p>

          <h3 class="text-xl font-semibold mt-6 mb-3 text-orange-400">Peut-on utiliser Bootstrap et Tailwind ensemble ?</h3>
          <p class="mb-4">
            Techniquement oui, mais c’est rarement une bonne idée.
            Mélanger les frameworks peut alourdir le CSS et créer des règles incohérentes.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Verdict final</h2>

          <p class="mb-4">
            Si vous cherchez le meilleur investissement long terme pour une UI produit moderne en 2026,
            <strong>Tailwind CSS est souvent le meilleur choix</strong> — surtout pour les projets React
            et les design systems scalables.
          </p>

          <p class="mb-4">
            Si votre priorité est de livrer rapidement avec des patterns UI standards,
            <strong>Bootstrap reste une option fiable et efficace</strong>.
          </p>

          <h2 class="text-2xl font-bold text-white mt-8 mb-4">Prochaines étapes</h2>
          <ul class="list-disc list-inside space-y-2 mb-6">
            <li>Construire la même mise en page avec Bootstrap et Tailwind</li>
            <li>Comparer la vitesse, la flexibilité et le poids du CSS</li>
            <li>Choisir selon votre workflow et vos objectifs projet</li>
          </ul>
          `
        ,
        tags: ['Tailwind CSS', 'Bootstrap', 'CSS', 'Frontend', 'Web Dev'],
        seo: {
          title: 'Bootstrap vs Tailwind : quel framework CSS apprendre en 2026 ?',
          description:
            'Bootstrap vs Tailwind CSS en 2026 : performance, workflow, scalabilite et choix selon vos objectifs front-end.',
        },
      },
    }
  },
  //===================================
  //=========== Post (03) =============
  //===================================
  {
    id: 3,
    slug: 'script-to-storyboard-motion-workflow',
    title: 'From Script to Storyboard: The Pro Workflow for Motion Graphics',
    excerpt:
      'A complete professional guide to structuring motion graphics projects—from writing motion-ready scripts to building storyboards, animatics, and high-impact visual narratives.',
    content: `
      <h1 class="text-3xl md:text-4xl font-bold text-white mb-6">From Script to Storyboard: The Pro Workflow for Motion Graphics</h1>

      <p class="mb-4 text-muted-foreground">
        In motion graphics, a “script” is not just words. It’s a production blueprint: what the viewer should understand, feel, and see—beat by beat.
        If you master the path from <strong>script → storyboard → animatic</strong>, you will deliver faster, reduce revisions, and produce clearer videos that actually convert.
      </p>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">1) What “Motion-Ready” Script Really Means</h2>
      <p class="mb-4 text-muted-foreground">
        A motion-ready script is built in layers. The voice-over is only one layer. The best scripts also define intent, visuals, and on-screen keywords.
      </p>

      <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
        <h3 class="text-xl font-semibold text-orange-400 mb-3">The 4 Layers of a Motion Script</h3>
        <ul class="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>VO (Voice Over):</strong> what the narrator says.</li>
          <li><strong>Intent:</strong> what you want the viewer to feel (trust, urgency, curiosity).</li>
          <li><strong>Visual:</strong> what appears on screen (UI, metaphor, characters, graphs).</li>
          <li><strong>Keywords:</strong> short on-screen text (3–5 words maximum).</li>
        </ul>
      </div>

      <p class="mb-4 text-muted-foreground">
        If you can’t describe the visual for a sentence, the sentence is probably too abstract. Great motion scripts are easy to visualize.
      </p>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">2) The Beat System: How Pros Structure Motion</h2>
      <p class="mb-4 text-muted-foreground">
        Motion is not cut by “sentences”. It’s cut by <strong>beats</strong>—small units of meaning + rhythm. A beat is one key idea, one dominant visual.
      </p>

      <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Common Beat Types</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-muted-foreground">
        <li><strong>Hook beat (0–3s):</strong> stop the scroll.</li>
        <li><strong>Problem beat:</strong> show the pain clearly.</li>
        <li><strong>Insight beat:</strong> the “aha” moment.</li>
        <li><strong>Solution beat:</strong> present the product/service.</li>
        <li><strong>Proof beat:</strong> numbers, logos, results, credibility.</li>
        <li><strong>CTA beat:</strong> one clear action.</li>
      </ul>

      <div class="overflow-x-auto my-6 rounded-xl border border-border">
        <table class="w-full min-w-[720px] border-collapse text-sm">
          <thead class="bg-muted/60">
            <tr>
              <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Video Type</th>
              <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Typical Beat Length</th>
              <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Notes</th>
            </tr>
          </thead>
          <tbody class="text-muted-foreground">
            <tr>
              <td class="px-4 py-3 border-b">Reels / TikTok</td>
              <td class="px-4 py-3 border-b">1–2.5 seconds</td>
              <td class="px-4 py-3 border-b">High rhythm, frequent pattern interrupts</td>
            </tr>
            <tr>
              <td class="px-4 py-3 border-b">Explainer 60–90s</td>
              <td class="px-4 py-3 border-b">2–6 seconds</td>
              <td class="px-4 py-3 border-b">Clear ideas, readable on-screen text</td>
            </tr>
            <tr>
              <td class="px-4 py-3 border-b">Corporate 2–3 min</td>
              <td class="px-4 py-3 border-b">4–10 seconds</td>
              <td class="px-4 py-3 border-b">More breathing room, deeper explanations</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">3) Storyboard That Clients Understand (Fast)</h2>
      <p class="mb-4 text-muted-foreground">
        A storyboard is not about beautiful drawings. It’s a decision tool. The goal is to validate: structure, clarity, and visual direction—before animation starts.
      </p>

      <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Storyboard Formats</h3>
      <ul class="list-disc list-inside space-y-2 mb-6 text-muted-foreground">
        <li><strong>Simple storyboard:</strong> 6–12 key frames for a 60s video. Fast + effective.</li>
        <li><strong>Detailed storyboard:</strong> more frames, camera notes, transitions, timing, SFX cues.</li>
      </ul>

      <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
        <h3 class="text-xl font-semibold text-orange-400 mb-3">Client-Friendly Storyboard Table</h3>
        <ul class="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>Frame #</strong> (01, 02, 03...)</li>
          <li><strong>Thumbnail</strong> (sketch or screenshot)</li>
          <li><strong>VO line</strong></li>
          <li><strong>On-screen text</strong></li>
          <li><strong>Motion notes</strong> (camera, transition, emphasis)</li>
          <li><strong>Timing</strong> (ex: 0:03–0:06)</li>
        </ul>
      </div>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">4) The Animatic: The Step That Saves the Most Time</h2>
      <p class="mb-4 text-muted-foreground">
        The animatic is storyboard + timing + audio (even temporary). This is where you fix pacing and clarity before you spend hours animating.
      </p>

      <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">How to Build a Fast Animatic</h3>
      <ol class="list-decimal list-inside space-y-2 mb-6 text-muted-foreground">
        <li>Export storyboard frames (even rough).</li>
        <li>Place frames in a timeline (Premiere / After Effects / CapCut).</li>
        <li>Add VO (temporary is fine).</li>
        <li>Add a simple music bed (optional but useful).</li>
        <li>Adjust scene durations until it feels “natural”.</li>
      </ol>

      <p class="mb-4 text-muted-foreground">
        Once the animatic is approved, production becomes predictable: you’re no longer guessing the rhythm.
      </p>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">5) Timing Rules That Instantly Improve Quality</h2>

      <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">The “2-Second” Readability Rule</h3>
      <p class="mb-4 text-muted-foreground">
        If text must be read, give it <strong>at least 2 seconds</strong>. Otherwise viewers feel rushed and retention drops.
      </p>

      <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Pattern Interrupts (Without Being Noisy)</h3>
      <p class="mb-4 text-muted-foreground">
        Every 5–8 seconds, refresh attention with one meaningful change: shot scale, direction, layout, or a new visual cue.
      </p>

      <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Breathing Space</h3>
      <p class="mb-4 text-muted-foreground">
        Too much motion creates fatigue. Keep <strong>10–20%</strong> of your video calmer to let the brain absorb information.
      </p>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">6) The Most Common Mistakes (And Fixes)</h2>

      <ul class="list-disc list-inside space-y-3 text-muted-foreground mb-6">
        <li><strong>Pretty storyboard, unclear strategy:</strong> 1 frame should equal 1 idea.</li>
        <li><strong>Too much on-screen text:</strong> keep it 3–5 words, max 7.</li>
        <li><strong>No proof:</strong> add a credibility beat (logos, numbers, results).</li>
        <li><strong>Transitions “for style only”:</strong> every transition should have a reason (time, cause→effect, before→after).</li>
      </ul>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">7) Copy/Paste Templates (Production-Ready)</h2>

      <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
        <h3 class="text-xl font-semibold text-orange-400 mb-3">Script Template (Hook → Problem → Solution → Proof → CTA)</h3>
        <ul class="list-disc list-inside space-y-2 text-muted-foreground">
          <li><strong>HOOK (0–3s):</strong> VO + Visual + On-screen</li>
          <li><strong>PROBLEM (3–15s):</strong> Beat 1, Beat 2</li>
          <li><strong>SOLUTION (15–40s):</strong> Beat 3, Beat 4</li>
          <li><strong>PROOF (40–55s):</strong> Beat 5</li>
          <li><strong>CTA (55–60s):</strong> VO + Visual + On-screen</li>
        </ul>
      </div>

      <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
        <h3 class="text-xl font-semibold text-orange-400 mb-3">Storyboard Table Columns</h3>
        <p class="text-muted-foreground mb-3">
          Frame # · Thumbnail · VO · On-screen text · Motion notes · Timing
        </p>
        <p class="text-muted-foreground">
          This format makes approvals faster because the client can validate structure without guessing your intent.
        </p>
      </div>

      <h2 class="text-2xl font-bold text-white mt-10 mb-4">Final Thought</h2>
      <p class="mb-4 text-muted-foreground">
        If you want to look “senior” in motion graphics, don’t start by animating. Start by structuring:
        <strong>beats, storyboard, animatic</strong>. That’s how you deliver clarity, speed, and confidence—every time.
      </p>

    `,
    category: 'motion',
    coverImage: '/blog/blogPost3/script-to-storyboard-motion-workflow.png',
    publishedAt: '2026-01-31',
    readTimeMinutes: 10,
    tags: [
      'Motion Graphics',
      'Storyboarding',
      'Video Production',
      'Creative Workflow',
      'Visual Storytelling'
    ],
    featured: true,
    seo: {
      title: 'Script to Storyboard: Professional Motion Graphics Workflow',
      description:
        'Learn the professional motion graphics workflow—from motion-ready scripts to storyboards and animatics. A practical guide to building clear, high-impact motion videos.',
      ogImage:
        'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=1200&q=80',
    },
    i18n: {
      fr: {
        title: 'Du script au storyboard : le workflow professionnel en motion design',
        excerpt:
          'Guide complet du workflow professionnel en motion design : de l’écriture de scripts adaptés au motion à la création de storyboards et d’animatics pour des vidéos claires et impactantes.',
        content: `
          <h1 class="text-3xl md:text-4xl font-bold text-white mb-6">Du script au storyboard : le workflow pro pour le motion design</h1>

          <p class="mb-4 text-muted-foreground">
            En motion design, un “script” n’est pas juste un texte. C’est un plan de production : ce que le spectateur doit comprendre,
            ressentir et voir — <strong>beat par beat</strong>. Si tu maîtrises le chemin <strong>script → storyboard → animatic</strong>,
            tu livres plus vite, tu réduis les retours, et tu produis des vidéos plus claires qui convertissent réellement.
          </p>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">1) Ce qu’un script “motion-ready” veut vraiment dire</h2>
          <p class="mb-4 text-muted-foreground">
            Un script adapté au motion se construit en couches. La voix-off n’est qu’une couche. Les meilleurs scripts définissent aussi
            l’intention, le visuel, et les mots clés à afficher à l’écran.
          </p>

          <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
            <h3 class="text-xl font-semibold text-orange-400 mb-3">Les 4 couches d’un script motion</h3>
            <ul class="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>VO (Voice Over) :</strong> ce que dit la narration.</li>
              <li><strong>Intention :</strong> l’émotion visée (confiance, urgence, curiosité).</li>
              <li><strong>Visuel :</strong> ce qu’on montre (UI, métaphore, personnages, graphes).</li>
              <li><strong>Mots clés :</strong> texte court à l’écran (3–5 mots maximum).</li>
            </ul>
          </div>

          <p class="mb-4 text-muted-foreground">
            Si tu n’arrives pas à imaginer un visuel pour une phrase, c’est souvent que la phrase est trop abstraite. Un bon script motion
            est “facile à visualiser”.
          </p>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">2) Le système des beats : comment les pros structurent une vidéo</h2>
          <p class="mb-4 text-muted-foreground">
            En motion, on ne découpe pas par “phrases”, on découpe par <strong>beats</strong> : petites unités de sens + rythme.
            Un beat = une idée principale + un visuel dominant.
          </p>

          <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Types de beats fréquents</h3>
          <ul class="list-disc list-inside space-y-2 mb-6 text-muted-foreground">
            <li><strong>Hook (0–3s) :</strong> stopper le scroll.</li>
            <li><strong>Problème :</strong> rendre la douleur claire.</li>
            <li><strong>Insight :</strong> moment “aha”.</li>
            <li><strong>Solution :</strong> présenter le produit/service.</li>
            <li><strong>Preuve :</strong> chiffres, logos, résultats, crédibilité.</li>
            <li><strong>CTA :</strong> une action simple et directe.</li>
          </ul>

          <div class="overflow-x-auto my-6 rounded-xl border border-border">
            <table class="w-full min-w-[720px] border-collapse text-sm">
              <thead class="bg-muted/60">
                <tr>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Type de vidéo</th>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Durée typique d’un beat</th>
                  <th class="px-4 py-3 text-left font-semibold border-b text-orange-400">Notes</th>
                </tr>
              </thead>
              <tbody class="text-muted-foreground">
                <tr>
                  <td class="px-4 py-3 border-b">Reels / TikTok</td>
                  <td class="px-4 py-3 border-b">1–2,5 secondes</td>
                  <td class="px-4 py-3 border-b">Rythme élevé, variations fréquentes</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 border-b">Explainer 60–90s</td>
                  <td class="px-4 py-3 border-b">2–6 secondes</td>
                  <td class="px-4 py-3 border-b">Clarté + lisibilité du texte à l’écran</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 border-b">Corporate 2–3 min</td>
                  <td class="px-4 py-3 border-b">4–10 secondes</td>
                  <td class="px-4 py-3 border-b">Plus de respiration, explications plus profondes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">3) Un storyboard que le client comprend (rapidement)</h2>
          <p class="mb-4 text-muted-foreground">
            Un storyboard n’est pas un concours de dessin. C’est un outil de décision. Le but : valider la structure, la clarté et la direction visuelle
            avant de commencer l’animation.
          </p>

          <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Formats de storyboard</h3>
          <ul class="list-disc list-inside space-y-2 mb-6 text-muted-foreground">
            <li><strong>Storyboard simple :</strong> 6–12 frames clés pour une vidéo 60s. Rapide + efficace.</li>
            <li><strong>Storyboard détaillé :</strong> plus de frames, notes caméra, transitions, timing, cues SFX.</li>
          </ul>

          <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
            <h3 class="text-xl font-semibold text-orange-400 mb-3">Table storyboard “client-friendly”</h3>
            <ul class="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Frame #</strong> (01, 02, 03...)</li>
              <li><strong>Miniature</strong> (croquis ou capture)</li>
              <li><strong>VO</strong></li>
              <li><strong>Texte à l’écran</strong></li>
              <li><strong>Notes motion</strong> (caméra, transition, emphasis)</li>
              <li><strong>Timing</strong> (ex: 0:03–0:06)</li>
            </ul>
          </div>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">4) L’animatic : l’étape qui fait gagner le plus de temps</h2>
          <p class="mb-4 text-muted-foreground">
            L’animatic = storyboard + timing + audio (même temporaire). C’est là que tu corriges le rythme et la clarté avant de passer des heures à animer.
          </p>

          <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Comment faire un animatic rapidement</h3>
          <ol class="list-decimal list-inside space-y-2 mb-6 text-muted-foreground">
            <li>Exporter les frames du storyboard (même rough).</li>
            <li>Assembler les frames sur une timeline (Premiere / After Effects / CapCut).</li>
            <li>Ajouter une VO (temporaire OK).</li>
            <li>Ajouter une musique simple (optionnel mais très utile).</li>
            <li>Ajuster les durées jusqu’à ce que le rythme “respire”.</li>
          </ol>

          <p class="mb-4 text-muted-foreground">
            Une fois l’animatic validé, la production devient prévisible : tu ne “devines” plus le rythme.
          </p>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">5) Règles de timing qui améliorent instantanément la qualité</h2>

          <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">La règle des 2 secondes (lisibilité)</h3>
          <p class="mb-4 text-muted-foreground">
            Si un texte doit être lu, donne-lui <strong>au moins 2 secondes</strong>. Sinon, le spectateur se sent pressé et la rétention baisse.
          </p>

          <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">Les “pattern interrupts” (sans être bruyant)</h3>
          <p class="mb-4 text-muted-foreground">
            Toutes les 5–8 secondes, relance l’attention via un changement utile : échelle, direction, layout, ou un nouveau cue visuel.
          </p>

          <h3 class="text-xl font-semibold text-orange-400 mt-6 mb-3">La respiration</h3>
          <p class="mb-4 text-muted-foreground">
            Trop de mouvement fatigue. Garde <strong>10–20%</strong> de la vidéo plus calme pour laisser le cerveau absorber l’info.
          </p>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">6) Les erreurs fréquentes (et les fixes)</h2>

          <ul class="list-disc list-inside space-y-3 text-muted-foreground mb-6">
            <li><strong>Storyboard joli mais stratégie floue :</strong> 1 frame = 1 idée.</li>
            <li><strong>Trop de texte à l’écran :</strong> vise 3–5 mots, max 7.</li>
            <li><strong>Pas de preuve :</strong> ajoute un beat de crédibilité (logos, chiffres, résultats).</li>
            <li><strong>Transitions “juste pour le style” :</strong> chaque transition doit avoir une raison (temps, cause→effet, avant→après).</li>
          </ul>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">7) Templates prêts à l’emploi (copier/coller)</h2>

          <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
            <h3 class="text-xl font-semibold text-orange-400 mb-3">Template Script (Hook → Problème → Solution → Preuve → CTA)</h3>
            <ul class="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>HOOK (0–3s) :</strong> VO + Visuel + Texte écran</li>
              <li><strong>PROBLÈME (3–15s) :</strong> Beat 1, Beat 2</li>
              <li><strong>SOLUTION (15–40s) :</strong> Beat 3, Beat 4</li>
              <li><strong>PREUVE (40–55s) :</strong> Beat 5</li>
              <li><strong>CTA (55–60s) :</strong> VO + Visuel + Texte écran</li>
            </ul>
          </div>

          <div class="p-5 rounded-2xl border border-border bg-card/30 my-6">
            <h3 class="text-xl font-semibold text-orange-400 mb-3">Colonnes recommandées pour le storyboard</h3>
            <p class="text-muted-foreground mb-3">
              Frame # · Miniature · VO · Texte écran · Notes motion · Timing
            </p>
            <p class="text-muted-foreground">
              Ce format accélère les validations : le client comprend la structure sans deviner tes intentions.
            </p>
          </div>

          <h2 class="text-2xl font-bold text-white mt-10 mb-4">Conclusion</h2>
          <p class="mb-4 text-muted-foreground">
            Si tu veux paraître “senior” en motion, ne commence pas par animer. Commence par structurer :
            <strong>beats, storyboard, animatic</strong>. C’est comme ça que tu livres de la clarté, de la vitesse, et de la confiance — à chaque projet.
          </p>

        `,
        tags: [
          'Motion Design',
          'Storyboard',
          'Production Vidéo',
          'Workflow Créatif',
          'Storytelling Visuel'
        ],
        seo: {
          title: 'Workflow motion design : du script au storyboard',
          description:
            'Découvrez le workflow professionnel en motion design : scripts motion-ready, storyboards, animatics et méthodes pour créer des vidéos claires, efficaces et impactantes.',
        },
      },
    },
  }

];
