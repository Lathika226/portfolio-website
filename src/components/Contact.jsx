import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiMessageSquare } from 'react-icons/fi';
import { portfolioData } from '../config/portfolioData';

export default function Contact() {
  const { fullName, email, github, linkedin, location } = portfolioData.personal;

  return (
    <section id="contact" className="bg-slate-900 text-white pt-20 pb-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 gap-12 pb-16 border-b border-slate-800">
          {/* Left panel: Info */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Let's Connect!
            </h2>
            <p className="text-slate-400 max-w-md leading-relaxed text-sm">
              I am actively looking for internship and career opportunities. If you're a hiring manager or just want to collaborate, feel free to reach out.
            </p>
            
            <div className="space-y-4 pt-4 text-sm text-slate-350">
              <a 
                href={`mailto:${email}`}
                className="flex items-center gap-3 hover:text-white transition group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-brand-600 transition">
                  <FiMail className="w-4 h-4" />
                </div>
                <span>{email}</span>
              </a>

              <a 
                href={`https://linkedin.com/in/${linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-white transition group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-brand-600 transition">
                  <FiLinkedin className="w-4 h-4" />
                </div>
                <span>linkedin.com/in/{linkedin}</span>
              </a>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center">
                  <FiMapPin className="w-4 h-4" />
                </div>
                <span>{location}</span>
              </div>
            </div>
          </div>

          {/* Right panel: Direct Email Box */}
          <div className="bg-slate-800/40 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between">
            <div className="space-y-4 mb-8">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center">
                <FiMessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold">Have an opportunity or project?</h3>
              <p className="text-slate-400 text-xs leading-normal">
                Clicking the button below will open your native email app pre-populated with my email address.
              </p>
            </div>
            
            <a
              href={`mailto:${email}?subject=Collaboration / Job Opportunity`}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold bg-brand-600 hover:bg-brand-700 transition"
            >
              Send an Email
              <FiMail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {fullName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a 
              href={`https://github.com/${github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition inline-flex items-center gap-1.5"
            >
              <FiGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a 
              href={`https://linkedin.com/in/${linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition inline-flex items-center gap-1.5"
            >
              <FiLinkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a 
              href={`https://github.com/${github}/portfolio-website`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Source Code
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
