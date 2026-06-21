import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTrophy, FaCertificate, FaGithub, FaRocket } from 'react-icons/fa';

/* ─── Achievements Data ─── */
const achievements = [
  {
    icon: FaTrophy,
    title: 'Participated in AI Hackathons',
    description:
      'Competed in multiple AI-focused hackathons, building innovative solutions under tight deadlines and collaborating with talented teams.',
    gradient: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(251, 191, 36, 0.35)',
  },
  {
    icon: FaCertificate,
    title: 'Completed AI/ML Training Programs',
    description:
      'Successfully completed rigorous AI/ML training programs covering deep learning, NLP, computer vision, and reinforcement learning.',
    gradient: 'from-emerald-400 to-teal-500',
    glowColor: 'rgba(52, 211, 153, 0.35)',
  },
  {
    icon: FaGithub,
    title: 'Active GitHub Contributor',
    description:
      'Consistently contributing to open-source repositories, maintaining projects, and engaging with the global developer community.',
    gradient: 'from-violet-400 to-purple-500',
    glowColor: 'rgba(167, 139, 250, 0.35)',
  },
  {
    icon: FaRocket,
    title: 'Continuous Learning Journey',
    description:
      'Dedicated to lifelong learning — exploring cutting-edge research papers, online courses, and emerging AI technologies.',
    gradient: 'from-sky-400 to-indigo-500',
    glowColor: 'rgba(56, 189, 248, 0.35)',
  },
];

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 14,
    },
  },
};

/* ─── Pulse keyframes for the icon ring effect ─── */
const pulseRingVariants = {
  pulse: {
    scale: [1, 1.5, 1.8],
    opacity: [0.5, 0.2, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeOut',
    },
  },
};

/* ─── Achievement Card Component ─── */
const AchievementCard = ({ icon: Icon, title, description, gradient, glowColor }) => {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="glass-card rounded-2xl p-6 md:p-8 group cursor-default flex flex-col items-center text-center"
    >
      {/* Icon Container with animated pulse ring */}
      <div className="relative mb-6">
        {/* Pulse ring effect */}
        <motion.div
          variants={pulseRingVariants}
          animate="pulse"
          className={`absolute inset-0 rounded-full bg-gradient-to-br ${gradient}`}
        />
        {/* Icon circle */}
        <motion.div
          whileHover={{ rotate: 360, scale: 1.15 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shadow-xl z-10`}
          style={{ boxShadow: `0 6px 24px ${glowColor}` }}
        >
          <Icon className="text-white text-2xl" />
        </motion.div>
      </div>

      {/* Title */}
      <h3 className="text-lg md:text-xl font-bold font-display text-white mb-3 group-hover:text-primary-300 transition-colors duration-300">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm md:text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
        {description}
      </p>

      {/* Decorative bottom glow bar */}
      <div
        className="mt-6 h-1 w-12 rounded-full group-hover:w-24 transition-all duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
        }}
      />
    </motion.div>
  );
};

/* ─── Main Achievements Section ─── */
const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="achievements"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-10 w-80 h-80 bg-neon-purple/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 left-10 w-80 h-80 bg-primary-500/8 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Achievements</h2>
          <p className="section-subheading">
            Milestones and accomplishments along the way
          </p>
        </motion.div>

        {/* Achievement Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.title} {...achievement} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
