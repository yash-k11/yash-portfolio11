import { motion } from 'framer-motion';
import { Code2, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 sm:py-8 border-t border-border/50">
      <div className="container-custom px-4 md:px-8">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2 text-lg font-display font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <Code2 className="w-5 h-5 text-primary" />
            <span className="gradient-text">Portfolio</span>
          </motion.a>

          {/* Quick Links */}
          <div className="flex items-center gap-4 sm:gap-6 order-3 md:order-2">
            {['About', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs sm:text-sm text-muted-foreground order-2 md:order-3">
            © {currentYear} Alex Chen. Built with{' '}
            <Heart className="inline-block w-3 h-3 sm:w-4 sm:h-4 text-red-500 mx-0.5 sm:mx-1" />
            React
          </p>
        </div>
      </div>
    </footer>
  );
}
