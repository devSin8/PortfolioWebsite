'use client';

import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/devSin8',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/devsin8/',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    href: 'https://x.com/double1_a',
    icon: Twitter,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/adiii6806/',
    icon: Instagram,
  },
];

export default function Footer() {
  return (
    <footer className="py-6 px-6 mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-text/70 text-center sm:text-left">
          © 2025 Aditya Pandey. Built with Next.js.
        </p>
        <div className="flex items-center gap-2.5" aria-label="Social links">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-text/20 bg-background text-text/80 hover:border-accent/50 hover:text-accent transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

