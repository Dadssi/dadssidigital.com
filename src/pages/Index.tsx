import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { Footer } from '@/components/Footer';

const CustomCursor = lazy(() =>
  import('@/components/CustomCursor').then((mod) => ({ default: mod.CustomCursor }))
);
const AnimatedBackground = lazy(() =>
  import('@/components/AnimatedBackground').then((mod) => ({ default: mod.AnimatedBackground }))
);
const ProjectsSection = lazy(() =>
  import('@/components/ProjectsSection').then((mod) => ({ default: mod.ProjectsSection }))
);
const AboutSection = lazy(() =>
  import('@/components/AboutSection').then((mod) => ({ default: mod.AboutSection }))
);
const ContactSection = lazy(() =>
  import('@/components/ContactSection').then((mod) => ({ default: mod.ContactSection }))
);

const useInViewOnce = (rootMargin = '200px') => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, rootMargin]);

  return { ref, isVisible };
};

const Index = () => {
  const [enableDecorations, setEnableDecorations] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const shouldEnable = () =>
      !mediaQuery.matches && !reduceMotionQuery.matches;

    const idle =
      window.requestIdleCallback ??
      ((cb: IdleRequestCallback) => window.setTimeout(cb, 1500));
    const cancel =
      window.cancelIdleCallback ?? ((id: number) => window.clearTimeout(id));

    const id = idle(() => setEnableDecorations(shouldEnable()));

    const onChange = () => setEnableDecorations(shouldEnable());
    mediaQuery.addEventListener('change', onChange);
    reduceMotionQuery.addEventListener('change', onChange);

    return () => {
      cancel(id);
      mediaQuery.removeEventListener('change', onChange);
      reduceMotionQuery.removeEventListener('change', onChange);
    };
  }, []);

  const projects = useInViewOnce('200px');
  const about = useInViewOnce('200px');
  const contact = useInViewOnce('200px');

  const lazyFallback = useMemo(
    () => <div className="min-h-[30vh]" />,
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {enableDecorations && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}
      {enableDecorations && (
        <Suspense fallback={null}>
          <AnimatedBackground />
        </Suspense>
      )}
      <Navigation />
      
      <main className="relative z-10">
        <HeroSection />
        <ServicesSection />
        <div ref={projects.ref}>
          {projects.isVisible && (
            <Suspense fallback={lazyFallback}>
              <ProjectsSection />
            </Suspense>
          )}
        </div>
        <div ref={about.ref}>
          {about.isVisible && (
            <Suspense fallback={lazyFallback}>
              <AboutSection />
            </Suspense>
          )}
        </div>
        <div ref={contact.ref}>
          {contact.isVisible && (
            <Suspense fallback={lazyFallback}>
              <ContactSection />
            </Suspense>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
