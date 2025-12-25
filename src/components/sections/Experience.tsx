import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin, Award, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: 'Senior Software Engineer',
    company: 'Tech Innovations Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    description: 'Leading a team of 5 engineers in developing scalable microservices architecture. Reduced system latency by 40% and improved deployment frequency by 3x.',
    achievements: [
      'Architected and deployed a real-time data pipeline processing 1M+ events/day',
      'Mentored junior developers and established code review best practices',
      'Led migration from monolith to microservices architecture',
    ],
    type: 'full-time',
  },
  {
    title: 'Software Engineer',
    company: 'Digital Solutions Co.',
    location: 'New York, NY',
    period: '2020 - 2022',
    description: 'Full-stack development for enterprise SaaS platform. Implemented key features that increased user engagement by 60%.',
    achievements: [
      'Built responsive UI components used by 100K+ users daily',
      'Optimized database queries reducing load times by 50%',
      'Integrated third-party APIs for payment and analytics',
    ],
    type: 'full-time',
  },
  {
    title: 'Software Engineering Intern',
    company: 'StartupXYZ',
    location: 'Remote',
    period: 'Summer 2019',
    description: 'Developed frontend features for the company\'s flagship product. Gained hands-on experience with agile methodologies.',
    achievements: [
      'Implemented user dashboard with real-time notifications',
      'Contributed to open-source component library',
      'Participated in daily standups and sprint planning',
    ],
    type: 'internship',
  },
];

const certifications = [
  {
    title: 'AWS Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023',
    link: '#',
  },
  {
    title: 'Google Cloud Professional',
    issuer: 'Google Cloud',
    date: '2022',
    link: '#',
  },
  {
    title: 'Meta Frontend Developer',
    issuer: 'Meta',
    date: '2022',
    link: '#',
  },
];

function TimelineItem({ experience, index, isLast }: { experience: typeof experiences[0]; index: number; isLast: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative pl-8 lg:pl-0"
    >
      {/* Timeline line - mobile only */}
      {!isLast && (
        <div className="absolute left-[11px] lg:left-1/2 top-8 w-0.5 h-full bg-border lg:-translate-x-1/2" />
      )}

      <div className={`lg:flex items-start gap-6 lg:gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
        {/* Content */}
        <motion.div
          whileHover={{ y: -3 }}
          className={`flex-1 p-4 sm:p-6 rounded-xl sm:rounded-2xl glass-card ${index % 2 === 0 ? 'lg:text-right' : ''}`}
        >
          <div className={`flex items-center gap-2 mb-2 flex-wrap ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
              experience.type === 'full-time' 
                ? 'bg-primary/10 text-primary' 
                : 'bg-accent/10 text-accent'
            }`}>
              {experience.type === 'full-time' ? 'Full-time' : 'Internship'}
            </span>
          </div>
          
          <h3 className="font-display font-semibold text-lg sm:text-xl mb-1">{experience.title}</h3>
          <h4 className="text-primary font-medium text-sm sm:text-base mb-2">{experience.company}</h4>
          
          <div className={`flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
              {experience.period}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
              {experience.location}
            </span>
          </div>
          
          <p className="text-muted-foreground text-sm sm:text-base mb-3 sm:mb-4">{experience.description}</p>
          
          <ul className={`space-y-1.5 sm:space-y-2 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
            {experience.achievements.map((achievement, i) => (
              <li key={i} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                <span className={`text-primary mt-0.5 sm:mt-1 flex-shrink-0 ${index % 2 === 0 ? 'lg:order-2' : ''}`}>•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Timeline dot */}
        <div className="absolute left-0 lg:relative lg:left-auto flex items-center justify-center top-4 lg:top-0">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.15 + 0.2 }}
            className="w-6 h-6 rounded-full bg-primary flex items-center justify-center z-10"
          >
            <Briefcase className="w-3 h-3 text-primary-foreground" />
          </motion.div>
        </div>

        {/* Spacer for alternating layout */}
        <div className="hidden lg:block flex-1" />
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding relative bg-secondary/30">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4">
            Experience
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My career path and the experiences that shaped me as a developer
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8 md:space-y-12 mb-20">
          {experiences.map((exp, index) => (
            <TimelineItem
              key={exp.title + exp.company}
              experience={exp}
              index={index}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="font-display text-2xl font-bold text-center mb-8">
            <Award className="inline-block w-6 h-6 mr-2 text-primary" />
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <motion.a
                key={cert.title}
                href={cert.link}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-5 rounded-xl glass-card group flex items-center justify-between"
              >
                <div>
                  <h4 className="font-semibold group-hover:text-primary transition-colors">{cert.title}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.date}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
