import React, { useState } from 'react';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const allProjects = portfolioData.projects;

  const categories = ['All', 'Web Dev', 'Open Source', 'Data Science'];

  const filteredProjects = filter === 'All' 
    ? allProjects 
    : allProjects.filter(project => project.tag === filter);

  return (
    <section id="projects" className="py-20 bg-slate-50 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="mt-2 h-1.5 w-16 bg-brand-600 rounded-full mx-auto" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            A showcase of applications I have shipped and repositories I have contributed to.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center items-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition ${
                filter === cat
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const isResumeBuilder = project.id === 'resume-builder';
            return (
              <div
                key={project.id}
                className={`relative flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border transition duration-300 transform hover:-translate-y-1.5 hover:shadow-xl ${
                  isResumeBuilder
                    ? 'border-brand-500 shadow-md ring-2 ring-brand-500/20'
                    : 'border-slate-200/60 dark:border-slate-800/80 shadow-sm'
                }`}
              >
                {/* Special Top Banner for Resume Builder */}
                {isResumeBuilder && (
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-bold uppercase tracking-wider shadow">
                    ⭐ Built for Digital Heroes Trial
                  </div>
                )}

                <div>
                  {/* Icon & Links Header */}
                  <div className="flex justify-between items-center mb-6">
                    <FiFolder className={`w-8 h-8 ${isResumeBuilder ? 'text-brand-500' : 'text-slate-400'}`} />
                    <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-brand-600 dark:hover:text-brand-400 transition"
                          aria-label="View Code"
                        >
                          <FiGithub className="w-5 h-5" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-brand-600 dark:hover:text-brand-400 transition"
                          aria-label="Live Demo"
                        >
                          <FiExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Badge */}
                  <div className="mb-3">
                    <span className="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 tracking-wider mb-2">
                      {project.badge}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 mt-0.5">{project.role}</p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-5 leading-normal">
                    {project.description}
                  </p>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-4">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-500 dark:text-slate-450 leading-relaxed">
                        <span className="text-brand-500 mr-2 select-none">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Why I Built It & What It Proves */}
                  {project.whyBuilt && (
                    <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-850/50 text-xs italic text-slate-600 dark:text-slate-400 border border-slate-150 dark:border-slate-800/40">
                      <strong className="not-italic text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">Why I built it:</strong>
                      "{project.whyBuilt}"
                    </div>
                  )}
                  {project.proves && (
                    <div className="mt-3 p-3 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/20 text-xs text-indigo-800 dark:text-indigo-300 border border-indigo-100/30 dark:border-indigo-900/30">
                      <strong className="text-[10px] text-indigo-500/80 dark:text-indigo-400 uppercase tracking-wider block mb-1">What it proves:</strong>
                      {project.proves}
                    </div>
                  )}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 mt-6 border-t border-slate-100 dark:border-slate-800">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
