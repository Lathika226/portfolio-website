import React from 'react';
import { FiArrowRight, FiGithub, FiMail } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export default function Hero() {
  const { fullName, title, subTitle, email, github } = portfolioData.personal;
  const { mergedPRs, programName } = portfolioData.gssoc;

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-grid-subtle py-20">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-400/20 dark:bg-brand-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 text-center z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-6 border border-indigo-500/20 animate-pulse">
          ✨ Available for Internships
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-500 bg-clip-text text-transparent dark:from-brand-400 dark:via-indigo-300 dark:to-purple-400">
            {fullName}
          </span>
        </h1>

        {/* Headline */}
        <p className="text-xl md:text-3xl font-bold text-slate-800 dark:text-slate-200 mb-4 max-w-2xl mx-auto leading-tight">
          {title}
        </p>

        {/* Subhead */}
        <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
          Building tools & solving real problems. Currently a contributor to{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">{programName}</span> with{' '}
          <span className="font-bold text-brand-600 dark:text-brand-400">{mergedPRs} merged PRs</span>.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 shadow-lg shadow-brand-500/20 hover:shadow-xl transition transform hover:-translate-y-0.5"
          >
            View My Work
            <FiArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 transition transform hover:-translate-y-0.5"
          >
            Get In Touch
            <FiMail className="w-5 h-5" />
          </a>
        </div>

        {/* Social Icons Quick Links */}
        <div className="flex items-center justify-center gap-5 mt-12 text-slate-500 dark:text-slate-400">
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition"
            aria-label="GitHub"
          >
            <FiGithub className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
