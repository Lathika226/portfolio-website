import React from 'react';
import { FiCheckCircle, FiGitPullRequest, FiLayers, FiTrendingUp } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export default function OpenSource() {
  const { programName, role, mergedPRs, projectsCount, rank, profileUrl } = portfolioData.gssoc;
  const { github } = portfolioData.personal;

  const stats = [
    {
      icon: <FiGitPullRequest className="w-5 h-5 text-purple-500" />,
      label: "Merged Pull Requests",
      value: `${mergedPRs}+ PRs`
    },
    {
      icon: <FiLayers className="w-5 h-5 text-brand-500" />,
      label: "Repositories Contributed",
      value: `${projectsCount} Projects`
    },
    {
      icon: <FiTrendingUp className="w-5 h-5 text-emerald-500" />,
      label: "Program Rank",
      value: rank
    }
  ];

  const timeline = [
    {
      date: "May 2026",
      title: "Joined GSSoC 2026",
      desc: "Registered as an official contributor and selected target projects including HertzBeat."
    },
    {
      date: "June 2026",
      title: "First Merged PRs",
      desc: "Contributed document corrections and localization translations to HertzBeat monitoring tools."
    },
    {
      date: "Ongoing",
      title: "Scaling Contributions",
      desc: "Expanding contributions into coding logic and workflow automation in React and Java projects."
    }
  ];

  return (
    <section id="open-source" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Open Source Journey
          </h2>
          <div className="mt-2 h-1.5 w-16 bg-brand-600 rounded-full mx-auto" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Proud participant in open-source development, contributing to repositories globally.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Stats & Badge Container */}
          <div className="space-y-8">
            <div className="p-6 md:p-8 rounded-2xl glass shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <FiGitPullRequest className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{programName}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-450">{role}</p>
                </div>
              </div>

              {/* Grid of stats */}
              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {stats.map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50">
                    <div className="mb-2">{stat.icon}</div>
                    <div className="text-xl font-extrabold text-slate-900 dark:text-white">{stat.value}</div>
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 shadow-sm transition"
                >
                  View GSSoC Leaderboard
                </a>
                <a
                  href={`https://github.com/${github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-bold text-sm text-slate-700 dark:text-slate-350 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  Verify My GitHub Graph
                </a>
              </div>
            </div>
          </div>

          {/* Timeline Container */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-950 dark:text-slate-200 mb-4">Contribution Milestones</h3>
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 ml-2 space-y-8">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Point icon */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-slate-950 border-2 border-brand-500 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider">
                    {item.date}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">{item.title}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
