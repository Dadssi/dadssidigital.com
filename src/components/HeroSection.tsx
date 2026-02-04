import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Code, Palette, Film, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

const letterAnimation = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.03,
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

const AnimatedText = ({
  text,
  className,
  animate,
}: {
  text: string;
  className?: string;
  animate: boolean;
}) => {
  return (
    <span className={className}>
      {text.split('').map((char, i) =>
        animate ? (
          <motion.span
            key={i}
            custom={i}
            variants={letterAnimation}
            initial="hidden"
            animate="visible"
            className="inline-block"
            style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          >
            {char}
          </motion.span>
        ) : (
          <span
            key={i}
            className="inline-block"
            style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          >
            {char}
          </span>
        )
      )}
    </span>
  );
};

export const HeroSection = () => {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [enableAnimations, setEnableAnimations] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const idle =
      window.requestIdleCallback ??
      ((cb: IdleRequestCallback) => window.setTimeout(cb, 1500));
    const cancel =
      window.cancelIdleCallback ?? ((id: number) => window.clearTimeout(id));
    const id = idle(() => setEnableAnimations(true));
    return () => cancel(id);
  }, [reduceMotion]);
  const skillLabels = t('hero.skills', { returnObjects: true }) as string[];
  const titleLines = t('hero.titleLines', { returnObjects: true }) as string[];
  const skills = [
    { icon: Code, label: skillLabels[0], color: 'brand-orange' },
    { icon: Palette, label: skillLabels[1], color: 'brand-blue' },
    { icon: Film, label: skillLabels[2], color: 'brand-coral' },
    { icon: Sparkles, label: skillLabels[3], color: 'brand-purple' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-24 md:pb-0">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <motion.div
              initial={enableAnimations ? { opacity: 0, y: 20 } : false}
              animate={enableAnimations ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-muted-foreground">{t('hero.badge')}</span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <AnimatedText
                  text={titleLines[0] ?? ''}
                  className="block"
                  animate={enableAnimations}
                />
                <AnimatedText
                  text={titleLines[1] ?? ''}
                  className="block text-gradient"
                  animate={enableAnimations}
                />
                <AnimatedText
                  text={titleLines[2] ?? ''}
                  className="block"
                  animate={enableAnimations}
                />
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={enableAnimations ? { opacity: 0, y: 20 } : false}
              animate={enableAnimations ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="/projects"
                className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">{t('hero.primaryCta')}</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%]"
                  animate={{ backgroundPosition: ['0%', '100%', '0%'] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.a>
              
              <motion.a
                href="/contact"
                className="px-8 py-4 border border-border rounded-full font-medium hover:border-primary hover:text-primary transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('hero.secondaryCta')}
              </motion.a>
              <div className="md:hidden lg:hidden absolute left-1/2 bottom-60 ">
                {/* Scroll Indicator for Mobile*/}
                  <motion.div
                    initial={enableAnimations ? { opacity: 0, y: 20 } : false}
                    animate={enableAnimations ? { opacity: 1, y: 0 } : undefined}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                  >
                    <motion.div
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="flex flex-col items-center gap-2 text-muted-foreground"
                    >
                      <span className="text-xs uppercase tracking-widest">{t('hero.scroll')}</span>
                      <ArrowDown size={20} />
                    </motion.div>
                  </motion.div>
              </div>
            </motion.div>

            {/* Skills Pills */}
            <motion.div
              initial={enableAnimations ? { opacity: 0 } : false}
              animate={enableAnimations ? { opacity: 1 } : undefined}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.label}
                  initial={enableAnimations ? { opacity: 0, scale: 0.8 } : false}
                  animate={enableAnimations ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ delay: 1.4 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 cursor-pointer group"
                >
                  <skill.icon 
                    size={16} 
                    className={`text-${skill.color} group-hover:animate-pulse`}
                    style={{ color: `hsl(var(--${skill.color}))` }}
                  />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {skill.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Animated Visual */}
          <motion.div
            initial={enableAnimations ? { opacity: 0, scale: 0.8 } : false}
            animate={enableAnimations ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            {/* Central rotating element */}
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Middle ring */}
              <motion.div
                className="absolute inset-8 rounded-full border border-secondary/40"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Inner ring */}
              <motion.div
                className="absolute inset-16 rounded-full border border-accent/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Central glow */}
              <div className="absolute inset-24 rounded-full bg-gradient-radial from-primary/20 via-transparent to-transparent animate-pulse-glow" />

              {/* Orbiting elements */}
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.label}
                  className="absolute"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `rotate(${index * 90}deg) translateX(150px) rotate(-${index * 90}deg)`,
                  }}
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.5,
                  }}
                >
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-card border border-border/50 flex items-center justify-center backdrop-blur-sm"
                    whileHover={{ scale: 1.2 }}
                    style={{
                      boxShadow: `0 0 30px hsl(var(--${skill.color}) / 0.3)`,
                    }}
                  >
                    <skill.icon 
                      size={24} 
                      style={{ color: `hsl(var(--${skill.color}))` }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="hidden md:absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
