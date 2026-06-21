import React from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaChevronUp,
} from 'react-icons/fa';
import { SiKaggle } from 'react-icons/si';

/* ─── Social Links ─── */
const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/anuragkumar',
    icon: FaGithub,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/anuragkumar',
    icon: FaLinkedin,
  },
  {
    id: 'kaggle',
    label: 'Kaggle',
    href: 'https://kaggle.com/anuragkumar',
    icon: SiKaggle,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:anurag@example.com',
    icon: FaEnvelope,
  },
];

/* ─── Scroll to Top Handler ─── */
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/* ─── Footer Component ─── */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative">
      {/* ── Gradient Top Border ── */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), rgba(168,85,247,0.5), rgba(236,72,153,0.5), transparent)',
        }}
      />

      {/* ── Footer Content ── */}
      <div className="glass py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
          {/* Back to Top Button */}
          <motion.button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <FaChevronUp className="text-sm" />
          </motion.button>

          {/* Social Links Row */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-500/15 hover:border-indigo-500/30 transition-all duration-300"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <link.icon className="text-lg" />
              </motion.a>
            ))}
          </div>

          {/* Attribution */}
          <p className="text-center text-gray-400 text-sm">
            Designed and Developed by{' '}
            <span className="gradient-text font-semibold">Anurag Kumar</span>
          </p>

          {/* Copyright */}
          <p className="text-center text-gray-600 text-xs">
            © {currentYear} Anurag Kumar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
