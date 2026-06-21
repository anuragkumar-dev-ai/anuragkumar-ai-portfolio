import { useCallback } from 'react';
import { motion } from 'framer-motion';
import Particles from '@tsparticles/react';
import { loadSlim } from 'tsparticles-slim';
import { TypeAnimation } from 'react-type-animation';
import { FaArrowDown, FaDownload, FaEnvelope, FaEye } from 'react-icons/fa';

/* ──────────────────────────────────────────────
   Hero Section
   – Full-viewport landing with particle background,
     profile avatar, typing roles, and CTA buttons.
   ────────────────────────────────────────────── */

// Framer-motion orchestration variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  /* ── Particle engine initialiser ── */
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  /* ── Particle configuration: subtle blue/purple connected dots ── */
  const particlesConfig = {
    fullScreen: false, // contained within the hero wrapper
    fpsLimit: 60,
    particles: {
      number: {
        value: 50, // keep it sparse for subtlety
        density: { enable: true, area: 900 },
      },
      color: {
        value: ['#6366f1', '#a855f7', '#818cf8'], // indigo → purple palette
      },
      shape: { type: 'circle' },
      opacity: {
        value: { min: 0.15, max: 0.45 },
        animation: { enable: true, speed: 0.8, minimumValue: 0.1, sync: false },
      },
      size: {
        value: { min: 1, max: 3 },
        animation: { enable: true, speed: 1.5, minimumValue: 0.5, sync: false },
      },
      links: {
        enable: true,
        distance: 160,
        color: '#6366f1',
        opacity: 0.18,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        outModes: { default: 'out' },
        random: true,
        straight: false,
      },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        resize: true,
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.35 } },
      },
    },
    detectRetina: true,
  };

  /* ── Smooth-scroll helper ── */
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-400"
    >
      {/* ── Particle canvas (behind everything) ── */}
      <Particles
        id="hero-particles"
        init={particlesInit}
        options={particlesConfig}
        className="absolute inset-0 z-0"
      />

      {/* ── Ambient gradient blobs for depth ── */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-mesh" />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Profile avatar — gradient ring with initials */}
        <motion.div variants={childVariants} className="mb-8">
          <div className="relative w-32 h-32 rounded-full p-[3px] bg-gradient-to-br from-primary-500 via-neon-purple to-neon-pink shadow-glow-md">
            <div className="w-full h-full rounded-full bg-dark-300 flex items-center justify-center">
              <span className="text-4xl font-display font-bold gradient-text select-none">
                AK
              </span>
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={childVariants}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-4"
        >
          <span className="gradient-text">Anurag Kumar</span>
        </motion.h1>

        {/* Typing role animation */}
        <motion.div
          variants={childVariants}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-primary-300 mb-6 h-10"
        >
          <TypeAnimation
            sequence={[
              'AI/ML Engineer',
              2000,
              'AIML Student',
              2000,
              'Future AI Researcher',
              2000,
              'Open Source Contributor',
              2000,
            ]}
            wrapper="span"
            speed={45}
            repeat={Infinity}
            cursor={true}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={childVariants}
          className="text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-10"
        >
          Building intelligent systems, AI projects, and solving real-world
          problems with Machine Learning and Generative AI.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={childVariants}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {/* View Projects — outline style, scrolls to #projects */}
          <button
            onClick={() => scrollTo('projects')}
            className="btn-outline flex items-center gap-2"
          >
            <FaEye className="text-sm" />
            View Projects
          </button>

          {/* Download Resume — primary filled */}
          <a
            href="/resume.pdf"
            download
            className="btn-primary flex items-center gap-2"
          >
            <FaDownload className="text-sm" />
            Download Resume
          </a>

          {/* Contact Me — outline, scrolls to #contact */}
          <button
            onClick={() => scrollTo('contact')}
            className="btn-outline flex items-center gap-2"
          >
            <FaEnvelope className="text-sm" />
            Contact Me
          </button>
        </motion.div>
      </motion.div>

      {/* ── Scroll-down indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        onClick={() => scrollTo('about')}
      >
        <span className="text-xs uppercase tracking-widest text-gray-500">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaArrowDown className="text-primary-400 text-lg" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
