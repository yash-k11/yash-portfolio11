import { motion } from 'framer-motion';
import { Code2, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-6 sm:py-8 border-t border-border/50">
      <div className="container-custom">
        <div className="flex flex-col items-center gap-4 sm:gap-5 text-center md:flex-row md:justify-between md:text-left">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex items-center gap-1.5 sm:gap-2 text-base sm:text-lg font-display font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <span className="gradient-text">Portfolio</span>
          </motion.a>

          {/* Quick Links */}
          <div className="flex items-center gap-4 sm:gap-6 order-3 md:order-2">
            {['About', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(`#${link.toLowerCase()}`); }}
                className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors touch-target inline-flex items-center justify-center"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground order-2 md:order-3 flex items-center gap-1">
            <span>© {currentYear} Alex Chen.</span>
            <span className="hidden xs:inline">Built with</span>
            <Heart className="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-500 mx-0.5" />
            <span className="hidden xs:inline">React</span>
          </p>
        </div>
      </div>
    </footer>
  );
}