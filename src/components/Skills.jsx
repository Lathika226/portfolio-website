import React from 'react';
import { portfolioData } from '../config/portfolioData';

export default function Skills() {
  const skillsCategories = portfolioData.skills;

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Skills & Expertise
          </h2>
          <div className="mt-2 h-1.5 w-16 bg-brand-600 rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {skillsCategories.map((category, idx) => (
            <div 
              key={idx} 
              className="p-6 md:p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 shadow-sm"
            >
              <h3 className="text-xl font-bold text-slate-950 dark:text-slate-200 mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                {category.category}
              </h3>
              
              <div className="space-y-5">
                {category.items.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="text-brand-600 dark:text-brand-400">{skill.level}</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      {/* Bar fill */}
                      <div 
                        className="h-full bg-gradient-to-r from-brand-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: skill.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
