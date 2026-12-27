import Section from '@/components/Section';
import type { Metadata } from 'next';
import HomeContent from './HomeContent';

export const metadata: Metadata = {
  title: 'Aditya Pandey — Developer Portfolio',
  description: 'Hi, I\'m Aditya Pandey. I enjoy designing and building applications, with a growing interest in software architecture and scalable system design. Currently exploring cloud computing and software architecture, with a focus on microservices and solution design.',
};

export default function Home() {
  return (
    <Section>
      <HomeContent />
    </Section>
  );
}
