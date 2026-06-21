import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Animation Variants ─── */
const overlayVariants = {
  visible: { opacity: 1 },
  exit: {
    opacity: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const contentVariants = {
  visible: { scale: 1, opacity: 1 },
  exit: {
    scale: 0.85,
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeIn' },
  },
};

/* ─── Loader Component ─── */
const Loader = () => {
  /* Track whether the loader is still visible */
  const [isLoading, setIsLoading] = useState(true);

  /* Dismiss the loader after 2 seconds */
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: '#0a0a14' }}
          variants={overlayVariants}
          initial="visible"
          exit="exit"
        >
          {/* ── Subtle radial glow behind the ring ── */}
          <div
            className="absolute w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
            }}
          />

          {/* ── Animated Content ── */}
          <motion.div
            className="relative flex flex-col items-center"
            variants={contentVariants}
            initial="visible"
            exit="exit"
          >
            {/* Spinning Ring — uses the .loader-ring CSS class from index.css */}
            <div className="relative w-[80px] h-[80px] flex items-center justify-center">
              <div className="loader-ring absolute inset-0" />

              {/* AK Monogram in Center */}
              <span
                className="relative z-10 text-2xl font-bold gradient-text select-none"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                AK
              </span>
            </div>

            {/* Loading text */}
            <motion.p
              className="mt-6 text-sm text-gray-500 tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Loading
              {/* Animated dots */}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              >
                ...
              </motion.span>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
