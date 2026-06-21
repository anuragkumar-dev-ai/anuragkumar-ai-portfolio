import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendarAlt, FaUniversity } from 'react-icons/fa';

/* ─── Floating Decorative Shapes ─── */
const FloatingDot = ({ size, top, left, delay, color }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: size,
      height: size,
      top,
      left,
      background: color,
    }}
    animate={{
      y: [0, -15, 0],
      opacity: [0.3, 0.7, 0.3],
    }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

const FloatingSquare = ({ size, top, right, delay, color }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{
      width: size,
      height: size,
      top,
      right,
      background: color,
      borderRadius: '4px',
    }}
    animate={{
      rotate: [0, 90, 180, 270, 360],
      y: [0, -10, 0],
      opacity: [0.2, 0.5, 0.2],
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

const FloatingTriangle = ({ size, bottom, left, delay, color }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{
      width: 0,
      height: 0,
      bottom,
      left,
      borderLeft: `${size / 2}px solid transparent`,
      borderRight: `${size / 2}px solid transparent`,
      borderBottom: `${size}px solid ${color}`,
    }}
    animate={{
      y: [0, -12, 0],
      rotate: [0, 15, -15, 0],
      opacity: [0.2, 0.5, 0.2],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

/* ─── Animation Variants ─── */
const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 15,
      duration: 0.8,
    },
  },
};

const iconVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 12,
      delay: 0.3,
    },
  },
};

const infoVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.5,
      duration: 0.5,
    },
  },
};

/* ─── Main Education Section ─── */
const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <section
      id="education"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background decorative gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-neon-purple/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Education</h2>
          <p className="section-subheading">
            Building a strong academic foundation in AI and Computer Science
          </p>
        </motion.div>

        {/* Education Card */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Floating decorative elements */}
          <FloatingDot size={8} top="10%" left="5%" delay={0} color="rgba(99, 102, 241, 0.5)" />
          <FloatingDot size={6} top="60%" left="90%" delay={1.5} color="rgba(168, 85, 247, 0.5)" />
          <FloatingDot size={10} top="80%" left="8%" delay={0.8} color="rgba(56, 189, 248, 0.4)" />
          <FloatingSquare size={10} top="15%" right="8%" delay={0.5} color="rgba(99, 102, 241, 0.3)" />
          <FloatingSquare size={7} top="70%" right="92%" delay={2} color="rgba(168, 85, 247, 0.3)" />
          <FloatingTriangle size={14} bottom="10%" left="85%" delay={1} color="rgba(236, 72, 153, 0.25)" />
          <FloatingTriangle size={10} bottom="70%" left="3%" delay={2.5} color="rgba(99, 102, 241, 0.3)" />

          {/* Glass Card */}
          <div className="glass-card rounded-3xl p-8 md:p-12 group cursor-default">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Graduation Icon with gradient circle */}
              <motion.div
                variants={iconVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="flex-shrink-0"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-xl"
                  style={{
                    boxShadow: '0 8px 32px rgba(99, 102, 241, 0.35)',
                  }}
                >
                  <FaGraduationCap className="text-white text-3xl md:text-4xl" />
                </motion.div>
              </motion.div>

              {/* Education Details */}
              <motion.div
                variants={infoVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="flex-1 text-center md:text-left"
              >
                {/* Degree Title */}
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold font-display text-white mb-2 group-hover:text-primary-300 transition-colors duration-300">
                  B.Tech Computer Science &amp; Engineering
                </h3>

                {/* Specialization Badge */}
                <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-primary-300">
                  Specialization: AI &amp; ML
                </span>

                {/* University Info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="w-8 h-8 rounded-lg bg-primary-500/15 flex items-center justify-center">
                      <FaUniversity className="text-primary-400 text-sm" />
                    </div>
                    <span className="text-gray-300 text-base">
                      University Placeholder
                    </span>
                  </div>

                  <div className="flex items-center gap-3 justify-center md:justify-start">
                    <div className="w-8 h-8 rounded-lg bg-primary-500/15 flex items-center justify-center">
                      <FaCalendarAlt className="text-primary-400 text-sm" />
                    </div>
                    <span className="text-gray-300 text-base">
                      2023 — 2027
                    </span>
                  </div>
                </div>

                {/* Decorative accent bar */}
                <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 group-hover:w-32 transition-all duration-500 mx-auto md:mx-0" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
