import React from 'react';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export default function Certifications() {
  const certs = portfolioData.certifications;

  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Certifications & Training
          </h2>
          <div className="mt-2 h-1.5 w-16 bg-brand-600 rounded-full mx-auto" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Professional qualifications and specialized learning pathways completed.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <div 
              key={idx}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 shadow-sm hover:shadow-md transition duration-300"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
                  <FiAward className="w-5 h-5" />
                </div>
                
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                  {cert.title}
                </h3>
                
                <p className="text-xs text-slate-550 dark:text-slate-400 mb-1">
                  {cert.issuer}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {cert.date}
                </span>
                
                {cert.credentialUrl && cert.credentialUrl !== '#' && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-350 transition"
                  >
                    Verify
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
