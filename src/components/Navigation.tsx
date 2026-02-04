import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { sendEvent } from "@/analytics/ga";


export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { i18n, t } = useTranslation();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const whatsappMessage = encodeURIComponent(t('nav.whatsappMessage'));
  const whatsappUrl = `https://wa.me/212661884396?text=${whatsappMessage}`;

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'fr' : 'en');
  };

  const isEnglish = (i18n.language || 'en').startsWith('en');

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between backdrop-blur-xl bg-background/70 border border-border/50 rounded-2xl px-6 py-3">
        {/* Logo */}
        <Link to="/" className="relative group">
          <span className="text-2xl font-bold text-gradient">DADSSI</span>
          <span className="text-2xl font-bold text-foreground">.DIGITAL</span>
          <motion.div
            className="absolute -bottom-1 left-0 h-0.5 bg-primary"
            initial={{ width: 0 }}
            whileHover={{ width: '100%' }}
            transition={{ duration: 0.3 }}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className="relative group">
              <span
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.name}
              </span>
              <motion.div
                className="absolute -bottom-1 left-0 h-0.5 bg-primary"
                initial={{ width: 0 }}
                animate={{ width: location.pathname === link.path ? '100%' : 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          ))}
        </div>

        {/* Right controls (Desktop/Tablet) */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Switch (tablet: flag only, desktop: flag + text) */}
          <motion.button
            onClick={toggleLanguage}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full
                       bg-card/50 border border-border/50 backdrop-blur-sm
                       hover:border-primary/50 transition-all duration-300"
            aria-label={t('nav.language')}
            type="button"
          >
            <img
              className="rounded-full"
              src={isEnglish ? '/flags/gb.svg' : '/flags/fr.svg'}
              alt={isEnglish ? 'English' : 'Français'}
              width={20}
              height={20}
              loading="lazy"
              decoding="async"
            />
            {/* Show EN/FR only on large screens to avoid layout break */}
            <span className="hidden lg:inline text-sm font-medium text-muted-foreground">
              {isEnglish ? 'EN' : 'FR'}
            </span>
          </motion.button>

          {/* CTA Button */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sendEvent({
                  category: "Engagement",
                  action: "click Whatsap",
                  label: "Header CTA"
                });
              }}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:glow-cyan transition-shadow whitespace-nowrap"
            >
              {t('nav.cta')}
            </a>
          </motion.div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="md:hidden text-foreground p-2"
          aria-label={t('nav.toggleMenu')}
          type="button"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden absolute top-full left-6 right-6 mt-2 backdrop-blur-xl bg-background/95 border border-border/50 rounded-2xl p-6"
          >
            <div className="flex flex-col gap-4">
              {/* Language switch in mobile menu */}
              <motion.button
                onClick={toggleLanguage}
                type="button"
                className="flex items-center justify-between w-full px-4 py-3 rounded-xl
                           bg-card/30 border border-border/50 hover:border-primary/40 transition-colors"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 }}
                aria-label={t('nav.language')}
              >
                <span className="text-sm font-medium text-foreground">
                  {t('nav.language')}
                </span>
                <span className="flex items-center gap-2">
                  <img
                    className="rounded-full"
                    src={isEnglish ? '/flags/gb.svg' : '/flags/fr.svg'}
                    alt={isEnglish ? 'English' : 'Français'}
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="text-sm font-medium text-muted-foreground">
                    {isEnglish ? 'EN' : 'FR'}
                  </span>
                </span>
              </motion.button>

              {/* Links */}
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block text-lg font-medium py-2 ${
                      location.pathname === link.path
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center w-full mt-2 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:glow-cyan transition-shadow"
                >
                  {t('nav.cta')}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
