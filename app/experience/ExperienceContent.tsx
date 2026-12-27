'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';

export default function ExperienceContent() {
  const highlights = [
    {
      label: 'Full-Stack Development:',
      text: 'Contributed to an academic portal serving 2,500+ students and 40+ faculty, automating attendance tracking and placement scoring.',
    },
    {
      label: 'Workflow Automation:',
      text: 'Built multi-level approval and notification systems using Next.js and Firebase, streamlining attendance escalation and verification.',
    },
    {
      label: 'Security & Access Control:',
      text: 'Implemented role-based access control (RBAC), secure authentication and Firestore security rules across multiple user roles.',
    },
    {
      label: 'Operational Efficiency:',
      text: 'Reduced manual administrative workload by approximately 40–60% through streamlined verifications.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="space-y-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      >
        <Link 
          href="/"
          className="inline-block text-xl sm:text-2xl font-semibold mb-8 text-accent hover:text-accent/80 transition-colors duration-200"
        >
          ← take me home
        </Link>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        className="text-xl sm:text-2xl font-semibold mb-8"
      >
        Experience
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="border-l-2 border-accent/30 pl-6 py-2 space-y-4"
      >
        <div className="space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
            <span className="text-accent font-medium text-base sm:text-lg">
              Intern — Student &amp; Faculty Portal (SHINE)
            </span>
          </div>
          <p className="text-sm sm:text-base text-text/70">
            SRM Institute of Science and Technology
          </p>
        </div>

        <ul className="space-y-3 text-sm sm:text-base leading-relaxed text-text/90">
          {highlights.map((item) => (
            <li key={item.label} className="flex gap-2.5">
              <span className="text-accent select-none" aria-hidden="true">•</span>
              <span>
                <strong className="text-text font-semibold">{item.label}</strong>{' '}
                {item.text}
              </span>
            </li>
          ))}
        </ul>

        <div className="pt-1">
          <Link
            href="https://www.shineportal.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm sm:text-base text-accent hover:text-accent/80 transition-colors duration-200 relative group"
            aria-label="Visit SHINE portal"
          >
            <ExternalLink
              className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            <span>https://www.shineportal.online/</span>
            <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-200 group-hover:w-full"></span>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        className="space-y-4 leading-relaxed pt-4"
      >
        <p className="text-base sm:text-lg mb-6">
          View my projects and contributions on GitHub.
        </p>
        
        <Link
          href="https://github.com/devSin8"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 text-base sm:text-lg text-accent hover:text-accent/80 transition-colors duration-200 relative group"
          aria-label="Visit Aditya Pandey GitHub profile"
        >
          <Github
            className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <span>https://github.com/devSin8</span>
          <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-200 group-hover:w-full"></span>
        </Link>
      </motion.div>
    </motion.div>
  );
}

