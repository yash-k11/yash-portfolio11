import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin, Award, ExternalLink } from 'lucide-react';

const experiences = [
  {
  title: 'Software Engineer',
  company: 'WonderBiz Technologies',
  location: 'Thane, India',
  period: '2025 - Present',
  description: 'Working as a Software Engineer on Industry 4.0 solutions, developing and maintaining scalable backend systems using .NET technologies. Actively involved in building microservices-based architectures, integrating industrial data systems, and improving application performance, reliability, and maintainability.',
  achievements: [
    'Developed and maintained RESTful APIs using ASP.NET Core and Web API',
    'Worked on microservices architecture for industrial automation and digital transformation solutions',
    'Collaborated with cross-functional teams to design and implement backend services',
    'Integrated databases and optimized queries for better system performance',
    'Followed clean architecture principles and industry best coding practices'
  ],
  type: 'full-time',
}
,
  {
  title: 'Java Developer Intern',
  company: 'Java Sparx Solution',
  location: 'Mumbai,Maharashtra',
  period: 'July 2024 – August 2024',
  description: 'Worked as a Java Developer Intern, gaining hands-on experience in core Java development and web-based application development. Contributed to backend logic and dynamic web pages while strengthening fundamentals of object-oriented programming and database management.',
  achievements: [
    'Developed and maintained JSP pages for dynamic web applications',
    'Applied Core Java concepts including OOP, collections, and exception handling',
    'Worked with DBMS concepts and integrated MySQL databases',
    'Implemented basic CRUD operations using Java and JSP',
    'Gained practical exposure to software development lifecycle and debugging'
  ],
  type: 'internship',
}
,
];

const certifications = [
  {
    title: 'Google Data Analytics',
    issuer: 'Google',
    date: '2024',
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
      className="relative pl-8 sm:pl-10 lg:pl-0"
    >
      {/* Timeline line - mobile/tablet */}
      {!isLast && (
        <div className="absolute left-3 sm:left-[14px] lg:left-1/2 top-10 w-0.5 h-[calc(100%+2rem)] bg-border lg:-translate-x-1/2" />
      )}

      <div className={`lg:flex items-start gap-6 lg:gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
        {/* Content */}
        <motion.div
          whileHover={{ y: -3 }}
          className={`flex-1 p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl glass-card ${index % 2 === 0 ? 'lg:text-right' : ''}`}
        >
          <div className={`flex items-center gap-2 mb-2 flex-wrap ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
            <span className={`px-2 py-0.5 text-[10px] sm:text-xs font-medium rounded-full ${
              experience.type === 'full-time' 
                ? 'bg-primary/10 text-primary' 
                : 'bg-accent/10 text-accent'
            }`}>
              {experience.type === 'full-time' ? 'Full-time' : 'Internship'}
            </span>
          </div>
          
          <h3 className="font-display font-semibold text-base sm:text-lg md:text-xl mb-1">{experience.title}</h3>
          <h4 className="text-primary font-medium text-sm sm:text-base mb-2">{experience.company}</h4>
          
          <div className={`flex flex-wrap gap-2 sm:gap-3 text-[10px] sm:text-xs md:text-sm text-muted-foreground mb-3 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{experience.period}</span>
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>{experience.location}</span>
            </span>
          </div>
          
          <p className="text-muted-foreground text-xs sm:text-sm md:text-base mb-3">{experience.description}</p>
          
          <ul className={`space-y-1.5 ${index % 2 === 0 ? 'lg:text-right' : ''}`}>
            {experience.achievements.map((achievement, i) => (
              <li key={i} className="text-[11px] sm:text-xs md:text-sm text-muted-foreground flex items-start gap-2">
                <span className={`text-primary mt-0.5 flex-shrink-0 ${index % 2 === 0 ? 'lg:order-2' : ''}`}>•</span>
                <span className="leading-relaxed">{achievement}</span>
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
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary flex items-center justify-center z-10"
          >
            <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary-foreground" />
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
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="experience" className="section-padding relative bg-secondary/30 overflow-hidden">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 sm:mb-10 md:mb-16"
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass-card text-xs sm:text-sm font-medium text-primary mb-3 sm:mb-4">
            Experience
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            My career path and the experiences that shaped me as a developer
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8 sm:space-y-10 md:space-y-12 mb-12 sm:mb-16 md:mb-20">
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
          <h3 className="font-display text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8 flex items-center justify-center gap-2">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {certifications.map((cert, index) => (
              <motion.a
                key={cert.title}
                href={cert.link}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-4 sm:p-5 rounded-xl glass-card group flex items-center justify-between gap-3 touch-target"
              >
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-sm sm:text-base group-hover:text-primary transition-colors truncate">{cert.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{cert.issuer} • {cert.date}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}