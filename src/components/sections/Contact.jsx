import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
} from 'react-icons/fa';
import { SiKaggle } from 'react-icons/si';

/* ─── Contact Links Data ─── */
const contactLinks = [
  {
    id: 'email',
    label: 'Email',
    value: 'anurag@example.com',
    href: 'mailto:anurag@example.com',
    icon: FaEnvelope,
    color: '#818cf8',
    bg: 'rgba(99, 102, 241, 0.12)',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/anuragkumar',
    href: 'https://linkedin.com/in/anuragkumar',
    icon: FaLinkedin,
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.12)',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/anuragkumar',
    href: 'https://github.com/anuragkumar',
    icon: FaGithub,
    color: '#e2e8f0',
    bg: 'rgba(226, 232, 240, 0.08)',
  },
  {
    id: 'kaggle',
    label: 'Kaggle',
    value: 'kaggle.com/anuragkumar',
    href: 'https://kaggle.com/anuragkumar',
    icon: SiKaggle,
    color: '#20beff',
    bg: 'rgba(32, 190, 255, 0.12)',
  },
  {
    id: 'location',
    label: 'Location',
    value: 'India',
    href: null, // Not a clickable link
    icon: FaMapMarkerAlt,
    color: '#f472b6',
    bg: 'rgba(244, 114, 182, 0.12)',
  },
];

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/* ─── Contact Section Component ─── */
const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  /* ── Form State ── */
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  /* ── Validation Errors ── */
  const [errors, setErrors] = useState({});

  /* ── Submission State ── */
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* Update form fields */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    /* Clear error for this field on change */
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  /* Validate all fields */
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* Handle form submission */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    /* Simulate a network request */
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    /* Reset success message after 4 seconds */
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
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
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subheading">
            Have a project in mind or just want to say hello? Feel free to reach
            out — I'd love to hear from you.
          </p>
        </motion.div>

        {/* ── Main Content Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ── Contact Form (3 cols) ── */}
          <motion.div
            className="lg:col-span-3"
            variants={itemVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8 space-y-6"
              noValidate
            >
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 outline-none transition-all duration-300 focus:ring-2 focus:ring-indigo-500/40 ${
                    errors.name
                      ? 'border-red-500/60'
                      : 'border-white/10 focus:border-indigo-500/50'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 outline-none transition-all duration-300 focus:ring-2 focus:ring-indigo-500/40 ${
                    errors.email
                      ? 'border-red-500/60'
                      : 'border-white/10 focus:border-indigo-500/50'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea…"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder-gray-500 outline-none transition-all duration-300 resize-none focus:ring-2 focus:ring-indigo-500/40 ${
                    errors.message
                      ? 'border-red-500/60'
                      : 'border-white/10 focus:border-indigo-500/50'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  /* Spinner */
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                ) : (
                  <>
                    <FaPaperPlane className="text-sm" />
                    Send Message
                  </>
                )}
              </motion.button>

              {/* Success Message */}
              {submitted && (
                <motion.p
                  className="text-center text-sm text-green-400"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  ✓ Message sent successfully! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* ── Contact Info Cards (2 cols) ── */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {contactLinks.map((link) => {
              /* Wrapper — either an <a> tag or a <div> depending on href */
              const Wrapper = link.href ? 'a' : 'div';
              const wrapperProps = link.href
                ? {
                    href: link.href,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                : {};

              return (
                <motion.div key={link.id} variants={itemVariants}>
                  <Wrapper
                    {...wrapperProps}
                    className={`glass-card rounded-2xl p-5 flex items-center gap-4 ${
                      link.href
                        ? 'cursor-pointer hover:border-indigo-500/30'
                        : ''
                    } transition-all duration-300 block`}
                  >
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: link.bg }}
                    >
                      <link.icon
                        className="text-lg"
                        style={{ color: link.color }}
                      />
                    </div>

                    {/* Label & Value */}
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">
                        {link.label}
                      </p>
                      <p className="text-white font-medium text-sm truncate">
                        {link.value}
                      </p>
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
