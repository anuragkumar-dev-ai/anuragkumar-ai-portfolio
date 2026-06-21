import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCertificate, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';

/* ─── Certificate Data ─── */
const certificates = [
  {
    id: 1,
    title: 'AI/ML Fundamentals',
    description: 'Comprehensive training in AI and ML basics',
    issuer: 'Coursera',
    date: 'Jan 2025',
    color: 'from-indigo-500 to-purple-600',
    iconBg: 'rgba(99, 102, 241, 0.15)',
  },
  {
    id: 2,
    title: 'Python for Data Science',
    description: 'Advanced Python programming for data analysis',
    issuer: 'IBM',
    date: 'Mar 2025',
    color: 'from-purple-500 to-pink-600',
    iconBg: 'rgba(168, 85, 247, 0.15)',
  },
  {
    id: 3,
    title: 'Deep Learning Specialization',
    description: 'Neural networks and deep learning concepts',
    issuer: 'DeepLearning.AI',
    date: 'Jun 2025',
    color: 'from-pink-500 to-rose-600',
    iconBg: 'rgba(236, 72, 153, 0.15)',
  },
];

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.2 },
  },
};

/* ─── Certificates Section Component ─── */
const Certificates = () => {
  /* Intersection observer to trigger entrance animation on scroll */
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  /* Modal state: stores the selected certificate object or null */
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certificates"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* ── Background Mesh ── */}
      <div className="absolute inset-0 bg-mesh opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto" ref={ref}>
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            Certifi<span className="gradient-text">cations</span>
          </h2>
          <p className="section-subheading">
            Professional certifications that validate my expertise in AI, ML,
            and Data Science.
          </p>
        </motion.div>

        {/* ── Certificate Cards Grid ── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              onClick={() => setSelectedCert(cert)}
              className="glass-card rounded-2xl p-6 cursor-pointer group"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{ background: cert.iconBg }}
              >
                <FaCertificate
                  className={`text-2xl bg-gradient-to-br ${cert.color} bg-clip-text`}
                  style={{ color: cert.color.includes('indigo') ? '#818cf8' : cert.color.includes('purple') ? '#c084fc' : '#f472b6' }}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">
                {cert.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {cert.description}
              </p>

              {/* Issuer & Date */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  {cert.issuer}
                </span>
                <span>{cert.date}</span>
              </div>

              {/* Hover indicator */}
              <div className="mt-4 flex items-center gap-2 text-xs text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FaExternalLinkAlt className="text-[10px]" />
                <span>Click to preview</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Certificate Modal ── */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setSelectedCert(null)}
            />

            {/* Modal Content */}
            <motion.div
              className="relative glass-heavy rounded-2xl p-8 max-w-lg w-full"
              variants={modalContentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-all duration-200"
                aria-label="Close modal"
              >
                <FaTimes />
              </button>

              {/* Certificate Icon */}
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
                style={{ background: selectedCert.iconBg }}
              >
                <FaCertificate
                  className="text-3xl"
                  style={{ color: selectedCert.color.includes('indigo') ? '#818cf8' : selectedCert.color.includes('purple') ? '#c084fc' : '#f472b6' }}
                />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedCert.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-6 leading-relaxed">
                {selectedCert.description}
              </p>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 rounded-xl p-4">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    Issuer
                  </span>
                  <p className="text-white font-medium mt-1">
                    {selectedCert.issuer}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    Date
                  </span>
                  <p className="text-white font-medium mt-1">
                    {selectedCert.date}
                  </p>
                </div>
              </div>

              {/* Placeholder Certificate Preview */}
              <div className="w-full h-48 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <FaCertificate className="text-4xl text-indigo-500/30 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">
                    Certificate Preview
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
