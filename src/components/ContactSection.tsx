import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSearchParams } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { sendEvent } from "@/analytics/ga";





const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dadssi-mohamed-abdelhak-2bb5b01aa?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', color: 'neon-cyan' },
  { name: 'Instagram', url: 'https://www.instagram.com/dadssi.digital?igsh=MTRtbDJheWpkM2x0Mw%3D%3D&utm_source=qr', color: 'neon-pink' },
  { name: 'Tiktok', url: 'https://www.tiktok.com/@dadssi.digital?_r=1&_t=ZS-93F90cuPQ0d', color: 'neon-green' },
  { name: 'GitHub', url: 'https://github.com/Dadssi', color: 'neon-purple' },
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [params] = useSearchParams();
  const success = params.get("success");
  const { t } = useTranslation();


  return (
    <section className="relative py-32 px-6" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-accent/10 text-accent mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              {t('contactSection.badge')}
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t('contactSection.titleLead')}{' '}
              <span className="text-gradient">{t('contactSection.titleHighlight')}</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-10 max-w-lg">
              {t('contactSection.description')}
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <motion.a
                href="mailto:hello@devfolio.com"
                className="flex items-center gap-4 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('contactSection.info.email')}</p>
                  <p className="font-medium group-hover:text-primary transition-colors">contact@dadssidigital.com</p>
                </div>
              </motion.a>

              <motion.a
                href="tel:+1234567890"
                className="flex items-center gap-4 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Phone size={20} className="text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('contactSection.info.phone')}</p>
                  <p className="font-medium group-hover:text-secondary transition-colors">+212 661 88 43 96</p>
                </div>
              </motion.a>

              <motion.div
                className="flex items-center gap-4"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MapPin size={20} className="text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('contactSection.info.location')}</p>
                  <p className="font-medium">{t('contactSection.info.locationValue')}</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  onClick={() => {
                    sendEvent({
                      category: "Engagement",
                      action: "Click Social Link",
                      label: link.name
                    });
                  }}
                  className="px-5 py-2.5 rounded-full border border-border text-sm font-medium hover:border-transparent transition-all"
                  style={{
                    '--hover-bg': `hsl(var(--${link.color}) / 0.1)`,
                    '--hover-color': `hsl(var(--${link.color}))`,
                  } as React.CSSProperties}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: `hsl(var(--${link.color}) / 0.1)`,
                    color: `hsl(var(--${link.color}))`,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              action="https://formspree.io/f/mqeewbzo"
              method="POST"
              className="relative p-8 rounded-3xl bg-card border border-border/50"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-secondary/10 blur-3xl" />

              <div className="relative space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactSection.form.name')}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={t('contactSection.form.namePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t('contactSection.form.email')}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={t('contactSection.form.emailPlaceholder')}
                      className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">{t('contactSection.form.subject')}</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder={t('contactSection.form.subjectPlaceholder')}
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                {/* Just to stay in the page */}
                <input
                  type="hidden"
                  name="_redirect"
                  value="https://dadssidigital.com/contact?success=true"
                />


                <div>
                  <label className="block text-sm font-medium mb-2">{t('contactSection.form.message')}</label>
                  <textarea
                    rows={5}
                    name="message"
                    required
                    placeholder={t('contactSection.form.messagePlaceholder')}
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                </div>

                {/* Anti-spam (honeypot) */}
                <input type="text" name="_gotcha" className="hidden" />

                {/* Optionnel: redirect après envoi */}
                {/* <input type="hidden" name="_redirect" value="https://dadssidigital.com/thank-you" /> */}
                <input
                  type="hidden"
                  name="_redirect"
                  value="https://dadssidigital.com/contact?success=true"
                />

                <motion.button
                  type="submit"
                  onClick={() => {
                    sendEvent({
                      category: "Contact",
                      action: "Submit Form",
                      label: "Contact Page"
                    });
                  }}
                  className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-medium flex items-center justify-center gap-2 group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t('contactSection.form.submit')}
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </div>
              {success && (
                <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-center">
                  {t('contactSection.form.success')}
                </div>
              )}

            </form>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
