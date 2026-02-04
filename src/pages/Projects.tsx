import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Code, Palette, Video, Sparkles } from 'lucide-react';
import { CustomCursor } from '@/components/CustomCursor';
import { Navigation } from '@/components/Navigation';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Footer } from '@/components/Footer';
import { getLocalizedProject, projects } from '@/data/projects';
import type { Project } from '@/types/project';
import { useTranslation } from 'react-i18next';

const Projects = () => {
  const { t, i18n } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: t('projectsPage.categories.all'), icon: null },
    { id: 'web', label: t('projectsPage.categories.web'), icon: Code },
    { id: 'graphic', label: t('projectsPage.categories.graphic'), icon: Palette },
    { id: 'video', label: t('projectsPage.categories.video'), icon: Video },
    { id: 'motion', label: t('projectsPage.categories.motion'), icon: Sparkles },
  ];

  const filteredProjects: Project[] =
    activeCategory === 'all'
      ? projects
      : projects.filter(project => project.category === activeCategory);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />
      <AnimatedBackground />
      <Navigation />

      <main className="relative z-10 pt-32">
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
                {t('projectsPage.badge')}
              </span>

              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-foreground">{t('projectsPage.titleLead')} </span>
                <span className="text-gradient">{t('projectsPage.titleHighlight')}</span>
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('projectsPage.subtitle')}
              </p>
            </motion.div>

            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-16"
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? 'bg-primary text-primary-foreground glow-cyan'
                      : 'bg-card/50 text-muted-foreground hover:text-foreground border border-border/50 hover:border-primary/30'
                  }`}
                >
                  {cat.icon && <cat.icon className="w-4 h-4" />}
                  {cat.label}
                </button>
              ))}
            </motion.div>

            {/* Projects Grid */}
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const localizedProject = getLocalizedProject(project, i18n.language);
                  return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="group relative"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">

                      {/* Image */}
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={project.thumbnail}
                          srcSet={project.thumbnailSrcSet}
                          sizes={project.thumbnailSizes}
                          alt={localizedProject.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                        {/* Overlay Links */}
                        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/50 backdrop-blur-sm">
                          <a
                            href={`/projects/${project.slug}`}
                            className="p-3 rounded-full bg-primary text-primary-foreground hover:glow-cyan transition-shadow"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </a>

                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-3 rounded-full bg-card text-foreground border border-border hover:border-primary/50 transition-colors"
                            >
                              <Github className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {localizedProject.title}
                        </h3>

                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {localizedProject.subtitle}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {localizedProject.tags.map(tag => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </motion.article>
                );
                })}
              </AnimatePresence>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-20"
            >
              <p className="text-muted-foreground mb-6">
                {t('projectsPage.cta.prompt')}
              </p>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:glow-cyan transition-shadow"
              >
                {t('projectsPage.cta.button')}
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
