import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Palette, Film, Sparkles, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const serviceConfigs = [
  { key: 'web', icon: Code, color: 'neon-cyan' },
  { key: 'graphic', icon: Palette, color: 'neon-purple' },
  { key: 'video', icon: Film, color: 'neon-pink' },
  { key: 'motion', icon: Sparkles, color: 'neon-green' },
];

const ServiceCard = ({
  service,
  index,
  learnMoreLabel,
}: {
  service: {
    icon: typeof Code;
    title: string;
    description: string;
    color: string;
    tags: string[];
  };
  index: number;
  learnMoreLabel: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative h-full p-8 rounded-2xl bg-card border border-border/50 overflow-hidden transition-all duration-500 hover:border-transparent">
        {/* Gradient border on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, hsl(var(--${service.color}) / 0.2), transparent)`,
          }}
        />
        
        {/* Glow effect */}
        <div 
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{ background: `hsl(var(--${service.color}))` }}
        />

        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
            style={{ 
              background: `hsl(var(--${service.color}) / 0.1)`,
              border: `1px solid hsl(var(--${service.color}) / 0.2)`,
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <service.icon 
              size={28} 
              style={{ color: `hsl(var(--${service.color}))` }}
            />
          </motion.div>

          {/* Content */}
          <h3 className="text-xl font-semibold mb-3 group-hover:text-gradient transition-all">
            {service.title}
          </h3>
          
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {service.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {service.tags.map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Link */}
          <motion.a
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium group/link"
            style={{ color: `hsl(var(--${service.color}))` }}
            whileHover={{ x: 5 }}
          >
            {learnMoreLabel}
            <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useTranslation();
  const serviceContent = t('servicesSection.items', { returnObjects: true }) as Record<
    string,
    { title: string; description: string; tags: string[] }
  >;
  const [titleLead, titleHighlight] = t('servicesSection.title').split('&');

  return (
    <section className="relative py-32 px-6" id="services">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            {t('servicesSection.badge')}
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {titleLead?.trim()}{' '}
            <span className="text-gradient">{titleHighlight?.trim()}</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('servicesSection.subtitle')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {serviceConfigs.map((service, index) => {
            const content = serviceContent[service.key];
            return (
              <ServiceCard
                key={service.key}
                service={{
                  icon: service.icon,
                  color: service.color,
                  title: content?.title ?? '',
                  description: content?.description ?? '',
                  tags: content?.tags ?? [],
                }}
                index={index}
                learnMoreLabel={t('servicesSection.learnMore')}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
