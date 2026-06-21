import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaGraduationCap,
  FaRocket,
  FaLightbulb,
  FaCode,
} from 'react-icons/fa';

/* ──────────────────────────────────────────────
   About Section
   – Glass-card layout with bio text on one side,
     animated decorative element on the other,
     and a stats row at the bottom.
   ────────────────────────────────────────────── */

// Scroll-triggered container variants
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/* Highlight cards data */
const highlights = [
  {
    icon: FaGraduationCap,
    title: 'B.Tech CSE (AI & ML)',
    description:
      'Pursuing a degree focused on Artificial Intelligence and Machine Learning, building a strong academic foundation.',
  },
  {
    icon: FaRocket,
    title: 'Passionate Builder',
    description:
      'Deeply passionate about AI, ML, Data Science, Python, and Agentic AI — always shipping real projects.',
  },
  {
    icon: FaLightbulb,
    title: 'Research & Innovation',
    description:
      'Interested in research, hackathons, internships, and building impactful products that solve real problems.',
  },
  {
    icon: FaCode,
    title: 'Entrepreneurial Vision',
    description:
      'Goal: Become a world-class AI Engineer and entrepreneur, pushing the frontiers of intelligent systems.',
  },
];

/* Stats data */
const stats = [
  { value: '5+', label: 'Projects' },
  { value: '3+', label: 'Certifications' },
  { value: '∞', label: 'Continuous Learning' },
];

const About = () => {
  /* react-intersection-observer for scroll-reveal */
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none bg-mesh opacity-60" />

      <motion.div
        ref={ref}
        className="relative z-10 max-w-6xl mx-auto"
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Section heading */}
        <motion.h2 variants={fadeUp} className="section-heading">
          About Me
        </motion.h2>
        <motion.p variants={fadeUp} className="section-subheading">
          A quick look at who I am, what drives me, and where I&#39;m headed.
        </motion.p>

        {/* ── Two-column split layout ── */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: text content */}
          <motion.div variants={fadeUp} className="space-y-6">
            <div className="glass-card rounded-2xl p-8">
              <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                I&#39;m <span className="gradient-text font-semibold">Anurag Kumar</span>, a
                B.Tech CSE (AI &amp; ML) student passionate about building intelligent
                systems. My core interests span{' '}
                <span className="text-primary-300 font-medium">
                  Machine Learning, Data Science, Python, and Agentic AI
                </span>
                . I thrive at the intersection of research and product development,
                constantly exploring hackathons, internships, and open-source
                contributions to sharpen my craft.
              </p>
              <p className="text-gray-400 leading-relaxed mt-4 text-base sm:text-lg">
                My ultimate goal is to become a{' '}
                <span className="text-white font-medium">
                  world-class AI Engineer and entrepreneur
                </span>
                , creating impactful products powered by Generative AI and
                cutting-edge ML research.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, title, description }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="glass-card rounded-xl p-5 group"
                >
                  <Icon className="text-2xl text-primary-400 mb-3 group-hover:text-neon-purple transition-colors" />
                  <h4 className="text-white font-semibold text-sm mb-1">
                    {title}
                  </h4>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: animated decorative element */}
          <motion.div
            variants={fadeLeft}
            className="flex items-center justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer rotating ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-primary-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                {/* Orbiting dot */}
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary-500 shadow-glow-sm" />
              </motion.div>

              {/* Middle pulsing ring */}
              <motion.div
                className="absolute inset-6 rounded-full border border-neon-purple/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-neon-purple shadow-glow-purple" />
              </motion.div>

              {/* Inner ring */}
              <motion.div
                className="absolute inset-12 rounded-full border border-neon-pink/15"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              >
                <div className="absolute -top-1 right-4 w-2 h-2 rounded-full bg-neon-pink" />
              </motion.div>

              {/* Centre glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-primary-500/20 via-neon-purple/10 to-neon-pink/10 flex items-center justify-center shadow-glow-lg"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <span className="text-4xl md:text-5xl font-display font-bold gradient-text select-none">
                    AI
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Stats row ── */}
        <motion.div
          variants={fadeUp}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="glass-card rounded-xl py-6 px-4 text-center"
            >
              <h3 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-1">
                {value}
              </h3>
              <p className="text-gray-400 text-sm">{label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
