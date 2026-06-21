import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/* ─── Icons ─── */
import { FaRobot, FaBook, FaChartLine, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

/* ──────────────────────────────────────────────────────────────
   PROJECT DATA
   ────────────────────────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    title: 'AI-Powered Life Goal Planner',
    description:
      'An intelligent AI assistant that helps users set goals, track progress, receive personalized recommendations, and improve productivity.',
    icon: FaRobot,
    tags: ['AI', 'Python', 'ML'],
    filter: 'AI/ML',
    color: '#A855F7',
    github: '#',
  },
  {
    id: 2,
    title: 'UniNotes',
    description:
      'A platform where students can upload, share, and access academic notes efficiently.',
    icon: FaBook,
    tags: ['Web', 'HTML', 'CSS', 'JS'],
    filter: 'Web',
    color: '#38BDF8',
    github: '#',
  },
  {
    id: 3,
    title: 'ML Prediction Project',
    description:
      'Predictive analytics project using Python and Machine Learning to uncover data-driven insights and forecast outcomes.',
    icon: FaChartLine,
    tags: ['ML', 'Python', 'Data Science'],
    filter: 'AI/ML',
    color: '#EC4899',
    github: '#',
  },
];

const filterOptions = ['All', 'AI/ML', 'Web'];

/* ──────────────────────────────────────────────────────────────
   ANIMATION VARIANTS
   ────────────────────────────────────────────────────────────── */

/** Heading fade-up */
const headingVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

/** Card entrance with stagger */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 180, damping: 22 },
  },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.25 } },
};

/* ──────────────────────────────────────────────────────────────
   PROJECT CARD COMPONENT
   ────────────────────────────────────────────────────────────── */
const ProjectCard = ({ project }) => {
  const Icon = project.icon;

  return (
    <motion.div
      variants={cardVariants}
      layout
      whileHover={{ y: -8 }}
      className="glass-card rounded-2xl overflow-hidden group flex flex-col"
    >
      {/* ── Gradient accent bar at top ── */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${project.color}, transparent)`,
        }}
      />

      <div className="p-6 md:p-8 flex flex-col flex-1">
        {/* ── Icon & Title Row ── */}
        <div className="flex items-start gap-4 mb-4">
          {/* Floating icon container */}
          <div className="relative shrink-0">
            <div
              className="absolute inset-0 rounded-xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500"
              style={{ backgroundColor: project.color }}
            />
            <div
              className="relative w-12 h-12 rounded-xl glass flex items-center justify-center
                         group-hover:shadow-glow-sm transition-shadow duration-300"
            >
              <Icon className="text-xl" style={{ color: project.color }} />
            </div>
          </div>

          <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-primary-300 transition-colors duration-300 leading-snug">
            {project.title}
          </h3>
        </div>

        {/* ── Description ── */}
        <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        {/* ── Tech Tags ── */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span key={tag} className="skill-badge text-xs">
              {tag}
            </span>
          ))}
        </div>

        {/* ── Actions ── */}
        <div className="flex items-center gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline !px-5 !py-2 text-sm gap-2"
          >
            <FaGithub className="text-base" />
            GitHub
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto text-gray-500 hover:text-primary-400 transition-colors duration-300"
            aria-label="View project"
          >
            <FaExternalLinkAlt />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

/* ──────────────────────────────────────────────────────────────
   PROJECTS SECTION
   ────────────────────────────────────────────────────────────── */
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  /* Scroll-reveal */
  const { ref: sectionRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  /* Filter logic */
  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filter === activeFilter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* ── Decorative mesh ── */}
      <div className="absolute inset-0 bg-mesh pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-14"
        >
          <h2 className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading">
            A selection of projects that showcase my skills and passion
          </p>
        </motion.div>

        {/* ── Filter Buttons ── */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filterOptions.map((option) => (
            <button
              key={option}
              onClick={() => setActiveFilter(option)}
              className={`relative px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300
                ${
                  activeFilter === option
                    ? 'text-white shadow-glow-sm'
                    : 'text-gray-400 hover:text-white glass hover:shadow-glow-sm'
                }`}
            >
              {/* Animated active background pill */}
              {activeFilter === option && (
                <motion.div
                  layoutId="activeProjectTab"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(99,102,241,0.35) 0%, rgba(168,85,247,0.25) 100%)',
                    border: '1px solid rgba(99,102,241,0.5)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{option}</span>
            </button>
          ))}
        </motion.div>

        {/* ── Project Cards Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── "More coming soon" hint (optional flair) ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center text-gray-600 text-sm mt-12"
        >
          More projects coming soon…
        </motion.p>
      </div>
    </section>
  );
};

export default Projects;
