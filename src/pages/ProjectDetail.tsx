import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { ProjectGallery } from '@/components/ProjectGallery';

import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Briefcase,
  User,
  Package,
  CheckCircle2,
  Target,
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

import { projects } from '@/data/projects';
import { Project } from '@/types/project';

const categoryLabels: Record<Project['category'], { label: string; color: string }> = {
  motion: { label: 'Motion Graphics', color: 'bg-brand-orange' },
  web: { label: 'Web Development', color: 'bg-brand-blue' },
  graphic: { label: 'Graphic Design', color: 'bg-brand-coral' },
  video: { label: 'Video Editing', color: 'bg-brand-purple' },
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Project not found.</p>
      </div>
    );
  }

  // ✅ enforce liveUrl for web (dev warning)
  if (import.meta.env.DEV && project.category === 'web' && !project.liveUrl) {
    console.warn(`[Project] Web project "${project.slug}" must have liveUrl`);
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />

      <main className="relative z-10 pt-32">
        {/* BACK */}
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </div>

        {/* HERO */}
        <section className="max-w-7xl mx-auto px-6 mb-20">
          <span
            className={`inline-block mb-4 px-4 py-1.5 rounded-full text-sm font-medium ${categoryLabels[project.category].color} text-primary-foreground`}
          >
            {categoryLabels[project.category].label}
          </span>

          <h1 className="text-5xl font-bold mb-4">{project.title}</h1>

          <p className="text-xl text-muted-foreground max-w-3xl mb-6">
            {project.subtitle}
          </p>

          {/* LIVE / BEHANCE CTA (optional) */}
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                        bg-card/60 border border-border/60 backdrop-blur-sm
                        hover:border-primary/50 transition-all duration-300
                        text-sm font-medium"
            >
              <ArrowUpRight className="w-4 h-4 text-primary" />
              <span>{project.liveLabel ?? 'View Project'}</span>
            </motion.a>
          )}


          {/* MEDIA */}
          {project.heroMedia.type === 'slider' && project.heroMedia.images?.length ? (
            <ProjectGallery images={project.heroMedia.images} title={project.title} />
          ) : (
            <div className="relative aspect-video rounded-2xl overflow-hidden border bg-black">
              {project.heroMedia.type === 'video' ? (
                <>
                  {/* Blurred background video */}
                  <video
                    muted
                    autoPlay
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-40"
                  >
                    <source src={project.heroMedia.src} type="video/mp4" />
                  </video>

                  {/* Main video */}
                  <video
                    controls
                    poster={project.heroMedia.poster}
                    className="relative z-10 w-full h-full object-contain"
                  >
                    <source src={project.heroMedia.src} type="video/mp4" />
                  </video>
                </>
              ) : (
                <img
                  src={project.heroMedia.src}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          )}
        </section>

        {/* SNAPSHOT */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <SnapshotItem icon={<Building2 />} label="Client" value={project.snapshot.client} />
            <SnapshotItem icon={<Briefcase />} label="Industry" value={project.snapshot.industry} />
            <SnapshotItem icon={<Package />} label="Project Type" value={project.snapshot.projectType} />
            <SnapshotItem icon={<User />} label="Role" value={project.snapshot.role} />
          </div>
        </section>

        {/* CONTEXT */}
        <Section title="Context & Objective">
          <p>{project.context.clientDescription}</p>
          <p>{project.context.situation}</p>
          <div className="border-l-4 border-primary pl-6">
            <Target className="inline w-5 h-5 mr-2" />
            {project.context.objective}
          </div>
        </Section>

        {/* CHALLENGE */}
        <Section title="The Challenge">
          <p>{project.challenge.overview}</p>
          <ul className="mt-6 space-y-3">
            {project.challenge.points.map((p, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                {p}
              </li>
            ))}
          </ul>
        </Section>

        {/* PROCESS */}
        <Section title="Process">
          <div className="grid md:grid-cols-3 gap-6">
            {project.process.map((step, i) => (
              <div key={i} className="border rounded-xl p-6">
                <h4 className="font-semibold mb-2">{step.title}</h4>
                <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                <ul className="space-y-2">
                  {step.details.map((d, j) => (
                    <li key={j} className="flex gap-2 text-sm">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* RESULT */}
        <Section title="Result">
          <p>{project.result.overview}</p>
          <ul className="mt-6 space-y-3">
            {project.result.valuePoints.map((p, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                {p}
              </li>
            ))}
          </ul>
        </Section>

        {/* NEXT PROJECT (slug-based) */}
        {project.nextProjectSlug && (
          <section className="max-w-7xl mx-auto px-6 mb-24">
            <Link
              to={`/projects/${project.nextProjectSlug}`}
              className="block border rounded-2xl p-8 hover:bg-muted"
            >
              <p className="text-sm text-muted-foreground mb-2">Next Project</p>
              <h3 className="text-2xl font-bold flex items-center gap-2">
                Discover Next
                <ArrowRight className="w-5 h-5" />
              </h3>
            </Link>
          </section>
        )}

        {/* CTA */}
        <section className="text-center mb-24">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full"
          >
            Start a Conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;

/* ---------------- SMALL COMPONENTS ---------------- */

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="max-w-7xl mx-auto px-6 mb-24">
    <h2 className="text-3xl font-bold mb-6">{title}</h2>
    <div className="space-y-4 text-muted-foreground">{children}</div>
  </section>
);

const SnapshotItem = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="border rounded-xl p-6">
    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
      {icon}
      {label}
    </div>
    <p className="font-medium">{value}</p>
  </div>
);
