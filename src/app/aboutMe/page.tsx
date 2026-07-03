'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DarkModeProvider } from '@/components/shared/DarkModeProvider';
import { Header } from '@/components/layout/header/page';
import { Footer } from '@/components/layout/footer/page';

const textBlocks = [
  'I am a Software Engineering student and Full-Stack Developer focused on backend development, software architecture, and building maintainable systems.',
  'Rather than only implementing features, I enjoy understanding the problem, modeling the domain, and designing solutions that remain clear and easy to evolve.',
  'My work combines TypeScript, Node.js, NestJS, React, Next.js, PostgreSQL, and Go with engineering practices such as domain-driven design, clean architecture, automated testing, and technical documentation.',
  'I learn by building complete applications, using each project to deepen my understanding of architecture, product development, and modern software engineering.',
  'I value curiosity, continuous learning, and collaboration, always aiming to deliver software that is both practical and well-engineered.',
]

const formatText = (text: string) => {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<span class="text-primary font-bold">$1</span>')

    // Languages
    .replace(
      /\bTypeScript\b/g,
      '<span class="text-blue-500 font-semibold">TypeScript</span>',
    )
    .replace(
      /\bGo\b/g,
      '<span class="text-cyan-500 font-semibold">Go</span>',
    )

    // Backend
    .replace(
      /Node\.js/g,
      '<span class="text-green-500 font-semibold">Node.js</span>',
    )
    .replace(
      /NestJS/g,
      '<span class="text-red-500 font-semibold">NestJS</span>',
    )

    // Frontend
    .replace(
      /React/g,
      '<span class="text-sky-500 font-semibold">React</span>',
    )
    .replace(
      /Next\.js/g,
      '<span class="text-purple-500 font-semibold">Next.js</span>',
    )

    // Database
    .replace(
      /PostgreSQL/g,
      '<span class="text-yellow-500 font-semibold">PostgreSQL</span>',
    )

    // Engineering
    .replace(
      /Software Engineering/g,
      '<span class="text-primary font-bold">Software Engineering</span>',
    )
    .replace(
      /software architecture/gi,
      '<span class="text-orange-500 font-bold">Software Architecture</span>',
    )
    .replace(
      /backend development/gi,
      '<span class="text-emerald-500 font-bold">Backend Development</span>',
    )
    .replace(
      /Domain-Driven Design/g,
      '<span class="text-indigo-500 font-bold">Domain-Driven Design</span>',
    )
    .replace(
      /Clean Architecture/g,
      '<span class="text-pink-500 font-bold">Clean Architecture</span>',
    )
    .replace(
      /automated testing/g,
      '<span class="text-red-500 font-bold">Automated Testing</span>',
    )
    .replace(
      /technical documentation/g,
      '<span class="text-amber-500 font-bold">Technical Documentation</span>',
    )
    .replace(
      /product development/gi,
      '<span class="text-teal-500 font-bold">Product Development</span>',
    )
    .replace(
      /domain/gi,
      '<span class="text-violet-500 font-semibold">domain</span>',
    )
    .replace(
      /maintainable systems/gi,
      '<span class="text-primary font-bold">maintainable systems</span>',
    )
    .replace(
      /continuous learning/gi,
      '<span class="text-green-500 font-bold">continuous learning</span>',
    )
    .replace(
      /well-engineered/gi,
      '<span class="text-primary font-bold">well-engineered</span>',
    );
};

export default function AboutMe() {
  const [displayText, setDisplayText] = useState('');
  const [blockIndex, setBlockIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (blockIndex < textBlocks.length) {
      if (charIndex < textBlocks[blockIndex].length) {
        const timeout = setTimeout(() => {
          setDisplayText((prev) => prev + textBlocks[blockIndex][charIndex]);
          setCharIndex(charIndex + 1);
        }, 15);

        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => {
          setDisplayText((prev) => prev + '\n\n');
          setBlockIndex(blockIndex + 1);
          setCharIndex(0);
        }, 500);
      }
    } else {
      setFinished(true);
    }
  }, [charIndex, blockIndex]);

  return (
    <DarkModeProvider>
      <div className="bg-background dark:bg-background-dark w-full overflow-x-hidden">
        <Header />
        <main className="flex flex-col items-center w-full min-h-screen px-8 py-16 text-center">
          <motion.h1
            className="text-5xl font-extrabold mb-8 tracking-wide text-primary"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Me
          </motion.h1>

          <motion.div
            className="max-w-3xl text-lg text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line shadow-lg p-6 bg-white dark:bg-gray-800 rounded-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: finished ? 1 : 0.7 }}
            transition={{ duration: 1.5 }}
            dangerouslySetInnerHTML={{ __html: formatText(displayText) }}
          />

          {!finished && (
            <span className="text-primary text-2xl animate-blink">|</span>
          )}

          <motion.div
            className="mt-8 space-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: finished ? 1 : 0 }}
            transition={{ duration: 1.5 }}
          >
            <p className="text-lg font-semibold">Santa Maria, Brazil</p>
            <p>
              Email:{' '}
              <a
                href="mailto:joaovictorcortabitart@gmail.com"
                className="text-primary hover:underline"
              >
                joaovictorcortabitart@gmail.com
              </a>
            </p>
            <p>
              GitHub:{' '}
              <a
                href="https://github.com/J-V-S-C"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                J-V-S-C
              </a>
            </p>
            <p>
              LinkedIn:{' '}
              <a
                href="https://www.linkedin.com/in/jo%C3%A3o-cortabitart-0183062b2/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                João Cortabitart
              </a>
            </p>
          </motion.div>
        </main>
        <Footer />
      </div>
    </DarkModeProvider>
  );
}
