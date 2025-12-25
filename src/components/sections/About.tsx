import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, Users } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, scalable, and well-documented code',
  },
  {
    icon: Palette,
    title: 'Design-Focused',
    description: 'Creating visually stunning and intuitive interfaces',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing for speed and exceptional user experience',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Working effectively in agile teams and environments',
  },
];

const techStack = [
  'React', 'TypeScript', 'Next.js', 'Node.js', 'Python', 'PostgreSQL',
  'AWS', 'Docker', 'GraphQL', 'Tailwind CSS', 'Git', 'MongoDB',
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4">
            About Me
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Passionate About <span className="gradient-text">Innovation</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover my journey as a software engineer and what drives me to create
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a <span className="text-foreground font-medium">Software Engineer</span> with 
                5+ years of experience building scalable web applications and digital solutions. 
                I specialize in full-stack development with a passion for creating seamless 
                user experiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey began with a curiosity for how things work, which led me to computer 
                science. Today, I transform complex problems into elegant solutions, always 
                focusing on <span className="text-foreground font-medium">performance</span>, 
                <span className="text-foreground font-medium"> accessibility</span>, and 
                <span className="text-foreground font-medium"> user experience</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing 
                to open source, or sharing knowledge with the developer community.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="mt-8">
              <h3 className="text-lg font-display font-semibold mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg glass-card text-foreground hover:text-primary transition-colors cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-6 rounded-2xl glass-card group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
