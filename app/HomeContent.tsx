'use client';

import { motion } from 'framer-motion';

export default function HomeContent() {
  const techStacks = [
    {
      category: 'Software Engineering Fundamentals',
      level: 'Proficient',
      items: ['OOP', 'Databases', 'SQL', 'Supabase', 'Firebase', 'APIs', 'Git'],
    },
    {
      category: 'System Design',
      level: 'Proficient',
      items: ['HLD', 'LLD', 'Design Patterns', 'Caching', 'Load Balancing', 'Distributed Systems'],
    },
    {
      category: 'Cloud and Architecture',
      level: 'Familiar',
      items: ['AWS', 'Microservices', 'Security', 'Deployment Architecture'],
    },
    {
      category: 'Business and Solution Designs',
      note: 'For future upskilling',
      items: [],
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
        className="space-y-4 leading-relaxed"
      >
        <h1 className="text-xl sm:text-2xl font-semibold text-text">
          Hi, I&apos;m <span className="text-accent">Aditya Pandey</span>
        </h1>
        <p className="text-base sm:text-lg">
          I enjoy designing and building applications, with a growing interest in <span className="text-accent">software architecture</span> and <span className="text-accent">scalable system design</span>.
        </p>
        <p className="text-base sm:text-lg">
          I&apos;m currently exploring <span className="text-accent">cloud computing</span> and <span className="text-accent">software architecture</span>, with a focus on <span className="text-accent">microservices</span> and <span className="text-accent">solution design</span>.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className="space-y-6 mt-12"
      >
        <h2 className="text-xl sm:text-2xl font-semibold text-text mb-6">Tech Stack</h2>

        {techStacks.map((group, groupIndex) => (
          <div key={group.category} className="space-y-3">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wider">
                {group.category}
              </h3>
              {group.level && (
                <span className="text-xs text-text/60 font-mono">
                  ({group.level})
                </span>
              )}
            </div>
            {group.items.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {group.items.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + groupIndex * 0.15 + index * 0.04 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 rounded-md border border-text/20 bg-background hover:border-accent/50 hover:text-accent transition-all duration-200 text-sm font-mono"
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            ) : (
              group.note && (
                <p className="text-sm text-text/70 font-mono">
                  {group.note}
                </p>
              )
            )}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
