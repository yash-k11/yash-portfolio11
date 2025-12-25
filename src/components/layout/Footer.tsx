import { motion } from 'framer-motion';
import { Code2, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container-custom px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-2 text-lg font-display font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <Code2 className="w-5 h-5 text-primary" />
            <span className="gradient-text">Portfolio</span>
          </motion.a>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} Alex Chen. Built with{' '}
            <Heart className="inline-block w-4 h-4 text-red-500 mx-1" />
            using React & Tailwind CSS
          </p>

          {/* Quick Links */}
          <div className="flex items-center gap-6">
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
        </div>
      </div>
    </footer>
  );
}
