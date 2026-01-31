import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Footer = () => {
  const { t } = useTranslation();
  const footerLinks = [
    {
      title: t('footer.sections.navigation'),
      links: [
        { name: t('nav.home'), path: '/' },
        { name: t('nav.services'), path: '/services' },
        { name: t('nav.projects'), path: '/projects' },
        { name: t('nav.about'), path: '/about' },
      ],
    },
    {
      title: t('footer.sections.services'),
      links: [
        { name: t('projectCategories.web'), path: '/services#web' },
        { name: t('projectCategories.graphic'), path: '/services#design' },
        { name: t('projectCategories.video'), path: '/services#video' },
        { name: t('projectCategories.motion'), path: '/services#motion' },
      ],
    },
    {
      title: t('footer.sections.connect'),
      links: [
        { name: 'LinkedIn', path: 'https://www.linkedin.com/in/dadssi-mohamed-abdelhak-2bb5b01aa?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app' },
        { name: 'Instagram', path: 'https://www.instagram.com/dadssi.digital?igsh=MTRtbDJheWpkM2x0Mw%3D%3D&utm_source=qr' },
        { name: 'Tiktok', path: 'https://www.tiktok.com/@dadssi.digital?_r=1&_t=ZS-93F90cuPQ0d' },
        { name: 'GitHub', path: 'https://github.com/Dadssi' },
      ],
    },
  ];

  return (
    <footer className="relative py-20 px-6 border-t border-border/50">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="text-3xl font-bold text-gradient">DADSSI</span>
              <span className="text-3xl font-bold text-foreground">.DIGITAL</span>
            </Link>
            
            <p className="text-muted-foreground max-w-sm mb-6">
              {t('footer.description')}
            </p>

            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={t('footer.newsletterPlaceholder')}
                className="flex-1 px-4 py-2.5 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none text-sm"
              />
              <motion.button
                className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('footer.newsletterButton')}
              </motion.button>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-semibold mb-4">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      target="_blank"
                      className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50">
          <p className="text-xs text-muted-foreground max-w-xl text-center md:text-left">
            {t("footer.analyticsNotice")}
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} <span className="text-gradient">DadssiDigital.</span> {t('footer.copyright')}
          </p>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  );
};
