import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBrain, FaCode, FaTrophy, FaPenFancy } from 'react-icons/fa';

/* ─── Experience Data ─── */
const experiences = [
  {
    icon: FaBrain,
    title: 'AI/ML Learner',
    description:
      'Continuously learning and implementing AI/ML algorithms and models',
    gradient: 'from-indigo-500 to-purple-600',
    glowColor: 'rgba(99, 102, 241, 0.4)',
  },
  {
    icon: FaCode,
    title: 'Open Source Contributor',
    description:
      'Contributing to open-source projects and collaborating with developers worldwide',
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(6, 182, 212, 0.4)',
  },
  {
    icon: FaTrophy,
    title: 'Hackathon Participant',
    description:
      'Participating in hackathons to solve real-world problems with innovative solutions',
    gradient: 'from-amber-500 to-orange-600',
    glowColor: 'rgba(245, 158, 11, 0.4)',
  },
  {
    icon: FaPenFancy,
    title: 'Content Creator',
    description:
      'Creating educational content about AI, ML, and technology',
    gradient: 'from-pink-500 to-rose-600',
    glowColor: 'rgba(236, 72, 153, 0.4)',
  },
];

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
    },
  },
};

/* ─── Experience Card Component ─── */
const ExperienceCard = ({ icon: Icon, title, description, gradient, glowColor, index }) => {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="glass-card rounded-2xl p-6 md:p-8 group cursor-default"
      style={{
        /* Override hover glow with the card's unique color */
        '--card-glow': glowColor,
      }}
    >
      {/* Icon with gradient background circle */}
      <div className="mb-6 flex justify-center md:justify-start">
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className={`w-14 h-14 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
          style={{
            boxShadow: `0 4px 20px ${glowColor}`,
          }}
        >
          <Icon className="text-white text-xl" />
        </motion.div>
      </div>

      {/* Card Content */}
      <h3 className="text-lg md:text-xl font-bold font-display text-white mb-3 group-hover:text-primary-300 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
        {description}
      </p>

      {/* Bottom accent line that animates on hover */}
      <div className="mt-6 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500 bg-gradient-to-r"
        style={{
          backgroundImage: `linear-gradient(to right, ${glowColor}, transparent)`,
        }}
      />
    </motion.div>
  );
};

/* ─── Main Experience Section ─── */
const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="experience"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background decorative gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-neon-purple/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Experience</h2>
          <p className="section-subheading">
            My journey through various roles and learning experiences
          </p>
        </motion.div>

        {/* Experience Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.title} {...exp} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
