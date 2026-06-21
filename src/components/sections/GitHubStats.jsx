import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaStar, FaCodeBranch, FaFire } from 'react-icons/fa';

/* ─── GitHub Username ─── */
const GITHUB_USERNAME = 'anuragkumar';

/* ─── GitHub Readme Stats URLs ─── */
const statsCards = [
  {
    label: 'GitHub Stats',
    url: `https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0a0a14`,
  },
  {
    label: 'GitHub Streak',
    url: `https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=tokyonight&hide_border=true&background=0a0a14`,
  },
  {
    label: 'Top Languages',
    url: `https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=tokyonight&hide_border=true&bg_color=0a0a14`,
  },
];

/* ─── Mock Contribution Data (last 12 weeks) ─── */
const contributionData = [
  { week: 'W1', commits: 12 },
  { week: 'W2', commits: 19 },
  { week: 'W3', commits: 8 },
  { week: 'W4', commits: 25 },
  { week: 'W5', commits: 15 },
  { week: 'W6', commits: 32 },
  { week: 'W7', commits: 21 },
  { week: 'W8', commits: 17 },
  { week: 'W9', commits: 28 },
  { week: 'W10', commits: 14 },
  { week: 'W11', commits: 35 },
  { week: 'W12', commits: 22 },
];

/* ─── Mock Dashboard Stats ─── */
const dashboardStats = [
  {
    label: 'Total Repos',
    value: '42+',
    icon: FaCodeBranch,
    color: '#818cf8',
    bg: 'rgba(99, 102, 241, 0.12)',
  },
  {
    label: 'Contributions',
    value: '1,240+',
    icon: FaFire,
    color: '#f472b6',
    bg: 'rgba(236, 72, 153, 0.12)',
  },
  {
    label: 'Stars',
    value: '380+',
    icon: FaStar,
    color: '#fbbf24',
    bg: 'rgba(251, 191, 36, 0.12)',
  },
];

/* ─── Animation Variants ─── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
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

const barVariants = {
  hidden: { scaleY: 0 },
  visible: (height) => ({
    scaleY: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

/* ─── GitHubStats Section Component ─── */
const GitHubStats = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  /* Determine the max value for scaling bar heights */
  const maxCommits = Math.max(...contributionData.map((d) => d.commits));

  return (
    <section
      id="github"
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
            GitHub <span className="gradient-text">Stats</span>
          </h2>
          <p className="section-subheading">
            A snapshot of my open-source journey and coding activity on GitHub.
          </p>
        </motion.div>

        {/* ── Dashboard Stats Cards ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {dashboardStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ background: stat.bg }}
              >
                <stat.icon className="text-xl" style={{ color: stat.color }} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── GitHub Readme Stats Images ── */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Stats card – spans full width on first row on large screens */}
          <motion.div
            variants={itemVariants}
            className="glass-card rounded-2xl p-4 lg:col-span-2 flex justify-center"
          >
            <img
              src={statsCards[0].url}
              alt={statsCards[0].label}
              className="w-full max-w-xl rounded-xl"
              loading="lazy"
            />
          </motion.div>

          {/* Streak & Top Languages side by side */}
          {statsCards.slice(1).map((card) => (
            <motion.div
              key={card.label}
              variants={itemVariants}
              className="glass-card rounded-2xl p-4 flex justify-center"
            >
              <img
                src={card.url}
                alt={card.label}
                className="w-full max-w-md rounded-xl"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* ── Contribution Graph (Animated Bars) ── */}
        <motion.div
          className="glass-card rounded-2xl p-6"
          variants={itemVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Header row */}
          <div className="flex items-center gap-3 mb-6">
            <FaGithub className="text-xl text-indigo-400" />
            <h3 className="text-lg font-semibold text-white">
              Contribution Activity
            </h3>
          </div>

          {/* Bar chart */}
          <div className="flex items-end justify-between gap-2 h-40">
            {contributionData.map((data, index) => {
              const heightPercent = (data.commits / maxCommits) * 100;

              return (
                <motion.div
                  key={data.week}
                  className="flex flex-col items-center flex-1 h-full justify-end"
                >
                  {/* Commit count label */}
                  <motion.span
                    className="text-[10px] text-gray-500 mb-1"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.05 }}
                  >
                    {data.commits}
                  </motion.span>

                  {/* Animated bar */}
                  <motion.div
                    className="w-full rounded-t-md"
                    style={{
                      height: `${heightPercent}%`,
                      background:
                        'linear-gradient(to top, rgba(99, 102, 241, 0.6), rgba(168, 85, 247, 0.8))',
                      originY: 1, // scale from bottom
                    }}
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: 0.3 + index * 0.05,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                  />

                  {/* Week label */}
                  <span className="text-[10px] text-gray-600 mt-2">
                    {data.week}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubStats;
