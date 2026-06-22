import React from 'react';
import { FiDatabase, FiCpu, FiCode, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export default function About() {
  const { bio, location } = portfolioData.personal;

  const coreFocus = [
    {
      icon: <FiDatabase className="w-6 h-6 text-emerald-500" />,
      title: "Data Analytics",
      desc: "Deriving clean insights from unstructured datasets using Python, SQL, and Pandas."
    },
    {
      icon: <FiCode className="w-6 h-6 text-brand-500" />,
      title: "Full-Stack React",
      desc: "Creating pixel-perfect, persistent frontends and integrations with modern design libraries."
    },
    {
      icon: <FiCpu className="w-6 h-6 text-purple-500" />,
      title: "Open Source",
      desc: "Actively contributing to international repositories and collaborating in public developer ecosystems."
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="mt-2 h-1.5 w-16 bg-brand-600 rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Bio text */}
          <div className="md:col-span-3 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Passionate about shipping code and solving real problems
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {bio}
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              My target is to secure internship or placement opportunities at top MNC tech companies 
              where I can apply my data analytics and engineering skills to products used by millions.
            </p>
            
            <div className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
              <FiMapPin className="text-brand-500" />
              <span>Based in {location}</span>
            </div>
          </div>

          {/* Core pillars grid */}
          <div className="md:col-span-2 space-y-4">
            {coreFocus.map((focus, i) => (
              <div 
                key={i}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 shadow-sm hover:shadow-md transition duration-300"
              >
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850">
                  {focus.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">{focus.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-normal">{focus.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HackerRank & Edge Section */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-850">
          <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center md:text-left">
            Coding Credentials & Competitive Edge
          </h4>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* HackerRank Badges */}
            <div className="flex flex-wrap gap-4">
              {portfolioData.competitiveEdge.hackerrank.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-sm w-full sm:w-[47%]">
                  <div className="text-lg font-black text-brand-600 dark:text-brand-400 select-none">
                    {badge.badge.split(' ')[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                      {badge.badge.split(' ').slice(1).join(' ')}
                    </h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Competitive Edge Statements */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 shadow-sm">
              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">Why Companies Should Hire Me</h5>
              <ul className="space-y-3">
                {portfolioData.competitiveEdge.summary.map((statement, idx) => (
                  <li key={idx} className="flex items-start text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 mr-2.5 text-[9px] font-bold flex-shrink-0 select-none">✓</span>
                    <span>{statement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
