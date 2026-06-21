import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaRocket, FaLaptopCode, FaAtom } from 'react-icons/fa';

/* ─── Timeline Data ─── */
const timelineEntries = [
  {
    year: '2024',
    title: 'Started AI/ML Journey',
    description:
      'Began exploring artificial intelligence and machine learning fundamentals',
    icon: FaRocket,
    gradient: 'from-indigo-500 to-purple-600',
    glowColor: 'rgba(99, 102, 241, 0.4)',
  },
  {
    year: '2025',
    title: 'Built Multiple Projects',
    description:
      'Developed AI-powered applications and contributed to open source',
    icon: FaLaptopCode,
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(6, 182, 212, 0.4)',
  },
  {
    year: '2026',
    title: 'Advanced AI Development and Research',
    description:
      'Pursuing advanced AI research and building production-grade systems',
    icon: FaAtom,
    gradient: 'from-violet-500 to-fuchsia-600',
    glowColor: 'rgba(139, 92, 246, 0.4)',
  },
];

/* ─── Animation Variants ─── */
const lineVariants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const entryVariants = {
  hiddenLeft: { opacity: 0, x: -60 },
  hiddenRight: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 16,
    },
  },
};

const dotVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 12,
      delay: 0.3,
    },
  },
};

/* ─── Single Timeline Entry ─── */
const TimelineEntry = ({ year, title, description, icon: Icon, gradient, glowColor, index, inView }) => {
  /* Determine side: even = left, odd = right (desktop only) */
  const isLeft = index % 2 === 0;

  return (
    <div className={`relative flex items-center w-full mb-12 last:mb-0 md:mb-16`}>
      {/* ─── Desktop Layout: alternating left / right ─── */}
      <div className="hidden md:flex items-center w-full">
        {/* Left content area */}
        <div className="w-5/12 flex justify-end pr-8">
          {isLeft && (
            <motion.div
              variants={entryVariants}
              initial="hiddenLeft"
              animate={inView ? 'visible' : 'hiddenLeft'}
              transition={{ delay: index * 0.25 }}
              className="glass-card rounded-2xl p-6 max-w-md group cursor-default"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}
                  style={{ boxShadow: `0 4px 16px ${glowColor}` }}
                >
                  <Icon className="text-white text-sm" />
                </div>
                <h3 className="text-lg font-bold font-display text-white group-hover:text-primary-300 transition-colors">
                  {title}
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {description}
              </p>
            </motion.div>
          )}
        </div>

        {/* Center dot & year badge */}
        <div className="flex flex-col items-center z-20">
          {/* Year badge */}
          <motion.span
            variants={dotVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: index * 0.25 }}
            className={`mb-2 px-3 py-1 rounded-full text-xs font-bold font-mono bg-gradient-to-r ${gradient} text-white shadow-lg`}
            style={{ boxShadow: `0 2px 12px ${glowColor}` }}
          >
            {year}
          </motion.span>
          {/* Connecting dot using the project's timeline-dot class */}
          <motion.div
            variants={dotVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: index * 0.25 + 0.1 }}
            className="timeline-dot z-20"
          />
        </div>

        {/* Right content area */}
        <div className="w-5/12 flex justify-start pl-8">
          {!isLeft && (
            <motion.div
              variants={entryVariants}
              initial="hiddenRight"
              animate={inView ? 'visible' : 'hiddenRight'}
              transition={{ delay: index * 0.25 }}
              className="glass-card rounded-2xl p-6 max-w-md group cursor-default"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center`}
                  style={{ boxShadow: `0 4px 16px ${glowColor}` }}
                >
                  <Icon className="text-white text-sm" />
                </div>
                <h3 className="text-lg font-bold font-display text-white group-hover:text-primary-300 transition-colors">
                  {title}
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {description}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* ─── Mobile Layout: all entries on the left ─── */}
      <div className="flex md:hidden items-start w-full gap-4">
        {/* Left column: dot + year */}
        <div className="flex flex-col items-center flex-shrink-0">
          <motion.span
            variants={dotVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: index * 0.2 }}
            className={`mb-2 px-3 py-1 rounded-full text-xs font-bold font-mono bg-gradient-to-r ${gradient} text-white`}
            style={{ boxShadow: `0 2px 10px ${glowColor}` }}
          >
            {year}
          </motion.span>
          <motion.div
            variants={dotVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: index * 0.2 + 0.1 }}
            className="timeline-dot"
          />
          {/* Connecting line segment for mobile (except last entry) */}
          {index < timelineEntries.length - 1 && (
            <div className="w-0.5 flex-1 mt-2 bg-gradient-to-b from-primary-500/40 to-transparent min-h-[40px]" />
          )}
        </div>

        {/* Right column: content card */}
        <motion.div
          variants={entryVariants}
          initial="hiddenRight"
          animate={inView ? 'visible' : 'hiddenRight'}
          transition={{ delay: index * 0.2 }}
          className="glass-card rounded-2xl p-5 flex-1 group cursor-default"
        >
          <div className="flex items-center gap-3 mb-2">
            <div
              className={`w-9 h-9 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}
              style={{ boxShadow: `0 4px 14px ${glowColor}` }}
            >
              <Icon className="text-white text-sm" />
            </div>
            <h3 className="text-base font-bold font-display text-white group-hover:text-primary-300 transition-colors">
              {title}
            </h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
            {description}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

/* ─── Main Timeline Section ─── */
const Timeline = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="timeline"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Timeline</h2>
          <p className="section-subheading">
            Key milestones in my learning and development journey
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">
          {/* ─── Desktop vertical connecting line (animated draw) ─── */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 origin-top"
            style={{
              background:
                'linear-gradient(180deg, rgba(99,102,241,0.6) 0%, rgba(168,85,247,0.4) 50%, rgba(139,92,246,0.2) 100%)',
            }}
          />

          {/* Timeline Entries */}
          {timelineEntries.map((entry, index) => (
            <TimelineEntry
              key={entry.year}
              {...entry}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
