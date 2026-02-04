import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryColors, getLocalizedProject, projects } from '@/data/projects';
import { useTranslation } from 'react-i18next'
import { Project } from '@/types/project';

const ProjectCard = ({
  project,
  index,
}: {
  project: Project;
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);
  const projectColor = categoryColors[project.category];
  const { t } = useTranslation();
  


  return (
    <Link to={`/projects/${project.slug}`} className="group">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="relative cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
          {/* Image */}
          <motion.img
            src={project.thumbnail}
            srcSet={project.thumbnailSrcSet}
            sizes={project.thumbnailSizes}
            alt={project.title}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Overlay */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: `linear-gradient(
                to top,
                hsl(var(--background)),
                ${projectColor.overlay}
              )`,
            }}
          />

          {/* Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: isHovered ? 1 : 0,
                y: isHovered ? 0 : 20,
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Category */}
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                style={{
                  background: `hsl(${projectColor.base}) / 0.2)`,
                  color: `hsl(${projectColor.base})`,
                }}
              >
                {t(`projectCategories.${project.category}`)}
              </span>

              {/* Title */}
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {project.title}
              </h3>

              {/* Tools */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Arrow */}
            <motion.div
              className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: `hsl(${projectColor.base})`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: isHovered ? 1 : 0,
                scale: isHovered ? 1 : 0,
                rotate: isHovered ? 0 : -90,
              }}
              transition={{ duration: 0.3 }}
            >
              <ArrowUpRight size={20} className="text-background" />
            </motion.div>
          </div>

          {/* Border glow */}
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              border: `2px solid hsl(var(--${projectColor}) / 0.5)`,
              boxShadow: `inset 0 0 30px hsl(var(--${projectColor}) / 0.1)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    </Link>
  );
};

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { t, i18n } = useTranslation()

  return (
    <section className="relative py-32 px-6" id="projects">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-secondary/10 text-secondary mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              {t('projectsSection.badge')}
            </motion.span>

            
            <h2 className="text-4xl md:text-5xl font-bold">
              {t("projectsSection.titlePart1")}{' '}
              <span className="text-gradient-secondary">
                {t("projectsSection.titlePart2")}
              </span>
            </h2>


          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:border-secondary hover:text-secondary transition-colors group"
          >
            {t('projectsSection.cta')}
            <ExternalLink
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 6).map((project, index) => (
            <ProjectCard
              key={project.id}
              project={getLocalizedProject(project, i18n.language)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
