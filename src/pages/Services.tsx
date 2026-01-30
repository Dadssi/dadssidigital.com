import { motion } from 'framer-motion';
import { Code, Palette, Video, Sparkles, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CustomCursor } from '@/components/CustomCursor';
import { Navigation } from '@/components/Navigation';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Footer } from '@/components/Footer';
import { useTranslation } from 'react-i18next';

const serviceConfigs = [
  { key: 'web', icon: Code, color: 'cyan', gradient: 'from-cyan-500 to-blue-500' },
  { key: 'graphic', icon: Palette, color: 'purple', gradient: 'from-purple-500 to-pink-500' },
  { key: 'video', icon: Video, color: 'pink', gradient: 'from-pink-500 to-rose-500' },
  { key: 'motion', icon: Sparkles, color: 'green', gradient: 'from-green-500 to-emerald-500' },
];

const Services = () => {
  const { t } = useTranslation();
  const servicesContent = t('servicesPage.items', { returnObjects: true }) as Record<
    string,
    { title: string; description: string; features: string[] }
  >;
  const processSteps = t('servicesPage.process.steps', { returnObjects: true }) as Array<{
    step: string;
    title: string;
    description: string;
  }>;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CustomCursor />
      <AnimatedBackground />
      <Navigation />

      <main className="relative z-10 pt-32">
        {/* Hero Section */}
        <section className="px-6 pb-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-20"
            >
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
                {t('servicesPage.badge')}
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="text-foreground">{t('servicesPage.titleLead')} </span>
                <span className="text-gradient">{t('servicesPage.titleHighlight')}</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {t('servicesPage.subtitle')}
              </p>
            </motion.div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-32">
              {serviceConfigs.map((service, index) => {
                const content = servicesContent[service.key];
                return (
                <motion.div
                  key={service.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl"
                    style={{
                      backgroundImage: `linear-gradient(135deg, hsl(var(--neon-${service.color})), transparent)`,
                    }}
                  />
                  <div className="relative p-8 rounded-3xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}>
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-4">{content?.title ?? ''}</h3>
                    <p className="text-muted-foreground mb-6">{content?.description ?? ''}</p>
                    
                    <ul className="space-y-3 mb-8">
                      {(content?.features ?? []).map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-muted-foreground">
                          <Check className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-primary font-medium group/link"
                    >
                      {t('servicesPage.serviceCta')}
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              );
              })}
            </div>

            {/* Process Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  <span className="text-foreground">{t('servicesPage.process.titleLead')} </span>
                  <span className="text-gradient">{t('servicesPage.process.titleHighlight')}</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  {t('servicesPage.process.subtitle')}
                </p>
              </div>

              <div className="relative">
                <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent hidden md:block" />
                
                <div className="grid md:grid-cols-5 gap-8">
                  {processSteps.map((item, index) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative text-center"
                    >
                      <div className="relative z-10 w-16 h-16 mx-auto mb-4 rounded-full bg-card border border-primary/30 flex items-center justify-center">
                        <span className="text-primary font-bold">{item.step}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center py-20 px-8 rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t('servicesPage.cta.title')}
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                {t('servicesPage.cta.description')}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:glow-cyan transition-shadow"
              >
                {t('servicesPage.cta.button')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
