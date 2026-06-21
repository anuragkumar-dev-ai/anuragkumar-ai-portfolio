import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/* ─── react-icons: Simple Icons (si) for branded tech ─── */
import {
  SiPython,
  SiCplusplus,
  SiMysql,
  SiHtml5,
  SiJavascript,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiGit,
  SiGithub,
  //SiVisualstudiocode,
  SiGooglecolab,
  SiJupyter,
} from 'react-icons/si';

/* ─── react-icons: Font Awesome (fa) for generic concepts ─── */
import { FaBrain, FaRobot, FaChartBar, FaDatabase } from 'react-icons/fa';

/* ──────────────────────────────────────────────────────────────
   SKILL DATA — organised by category
   ────────────────────────────────────────────────────────────── */
const categories = ['Programming', 'AI/ML', 'Tools'];

const skillsData = {
  Programming: [
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'C++', icon: SiCplusplus, color: '#00599C' },
    { name: 'SQL', icon: SiMysql, color: '#4479A1' },
    { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
    //{ name: 'CSS', icon: SiCss3, color: '#1572B6' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  ],
  'AI/ML': [
    { name: 'NumPy', icon: SiNumpy, color: '#013243' },
    { name: 'Pandas', icon: SiPandas, color: '#150458' },
    { name: 'Matplotlib', icon: FaChartBar, color: '#11557C' },
    { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
    { name: 'Machine Learning', icon: FaBrain, color: '#A855F7' },
    { name: 'Data Analytics', icon: FaDatabase, color: '#38BDF8' },
    { name: 'Generative AI', icon: FaRobot, color: '#EC4899' },
    { name: 'Agentic AI', icon: FaRobot, color: '#6366F1' },
  ],
  Tools: [
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
    //{ name: 'VS Code', icon: SiVisualstudiocode, color: '#007ACC' },
    { name: 'Google Colab', icon: SiGooglecolab, color: '#F9AB00' },
    { name: 'Jupyter Notebook', icon: SiJupyter, color: '#F37626' },
  ],
};

/* ──────────────────────────────────────────────────────────────
   ANIMATION VARIANTS
   ────────────────────────────────────────────────────────────── */

/** Container — orchestrates staggered children */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

/** Individual skill card entrance */
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 200, damping: 20 },
  },
  exit: { opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } },
};

/** Section heading fade-up */
const headingVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

/* ──────────────────────────────────────────────────────────────
   SKILL CARD COMPONENT
   ────────────────────────────────────────────────────────────── */
const SkillCard = ({ skill }) => {
  const Icon = skill.icon;

  return (
    <motion.div
      variants={cardVariants}
      layout
      whileHover={{ scale: 1.08, y: -6 }}
      whileTap={{ scale: 0.96 }}
      className="glass-card rounded-2xl p-5 flex flex-col items-center gap-3 group cursor-default"
    >
      {/* Icon with animated glow ring on hover */}
      <div className="relative">
        {/* Background glow */}
        <div
          className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
          style={{ backgroundColor: skill.color }}
        />
        <div
          className="relative w-14 h-14 rounded-xl glass flex items-center justify-center
                     group-hover:shadow-glow-sm transition-shadow duration-300"
        >
          <Icon
            className="text-2xl transition-colors duration-300"
            style={{ color: skill.color }}
          />
        </div>
      </div>

      {/* Skill name */}
      <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
        {skill.name}
      </span>

      {/* Animated accent bar — expands on hover */}
      <motion.div
        className="h-0.5 rounded-full"
        style={{ backgroundColor: skill.color }}
        initial={{ width: 0 }}
        whileInView={{ width: '60%' }}
        transition={{ delay: 0.3, duration: 0.5 }}
      />
    </motion.div>
  );
};

/* ──────────────────────────────────────────────────────────────
   SKILLS SECTION
   ────────────────────────────────────────────────────────────── */
const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Programming');

  /* Scroll-reveal: trigger animations when section enters viewport */
  const { ref: sectionRef, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* ── Decorative background mesh ── */}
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
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subheading">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* ── Category Filter Tabs ── */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300
                ${
                  activeCategory === category
                    ? 'text-white shadow-glow-sm'
                    : 'text-gray-400 hover:text-white glass hover:shadow-glow-sm'
                }`}
            >
              {/* Active pill background */}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(99,102,241,0.35) 0%, rgba(168,85,247,0.25) 100%)',
                    border: '1px solid rgba(99,102,241,0.5)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </motion.div>

        {/* ── Skills Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5"
          >
            {skillsData[activeCategory].map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;
