import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleField from '@/components/three/ParticleField';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-[85vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-0">
      {/* 3D Particle Background */}
      <ParticleField />
      
      {/* Gradient Overlays - Hidden on very small screens */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background pointer-events-none" />
      <div className="hidden sm:block absolute top-1/4 -left-24 sm:left-0 md:left-[10%] w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 bg-primary/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] animate-pulse-slow decorative-blob" />
      <div className="hidden sm:block absolute bottom-1/4 -right-24 sm:right-0 md:right-[10%] w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 lg:w-96 lg:h-96 bg-accent/20 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] animate-pulse-slow decorative-blob" style={{ animationDelay: '2s' }} />

      <div className="container-custom relative z-10 py-8 sm:py-0">
        <div className="max-w-4xl mx-auto text-center px-1">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3 sm:mb-4"
          >
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-card text-xs sm:text-sm font-medium text-primary">
              👋 Welcome to my portfolio
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight"
          >
            Hi, I'm{' '}
            <span className="gradient-text">Yash Khandagale</span>
          </motion.h1>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 sm:mb-8"
          >
            <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl text-muted-foreground font-medium leading-relaxed">
              <span className="text-foreground">Software Engineer</span> crafting
              <br className="hidden xs:block" />
              {' '}beautiful digital experiences
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-xl sm:max-w-2xl mx-auto mb-8 sm:mb-10 px-2"
          >
            I specialize in building exceptional web applications with modern technologies.
            Passionate about clean code, elegant design, and creating seamless user experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col xs:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 px-4 xs:px-0"
          >
            <Button
              variant="glow"
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="w-full xs:w-auto min-h-[48px] text-sm sm:text-base"
            >
              View Projects
            </Button>
            <Button
              variant="glass"
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="w-full xs:w-auto min-h-[48px] text-sm sm:text-base"
            >
              Contact Me
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-3 sm:gap-4"
          >
            {[
              { icon: Github, href: 'https://github.com/yashkhandagale-dotcom', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/yash-khandagale-a18345261/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:yashkhandagale9619@gmail.com', label: 'Email' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 sm:p-3 rounded-xl glass-card text-muted-foreground hover:text-primary transition-colors touch-target flex items-center justify-center"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator - Hidden on mobile for cleaner look */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="hidden sm:block absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollToSection('about')}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="p-2 rounded-full text-muted-foreground hover:text-primary transition-colors touch-target"
            aria-label="Scroll to About section"
          >
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}