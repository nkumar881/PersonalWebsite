import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-10">
      <div className="app-shell flex flex-col items-start justify-between gap-4 text-sm text-slate-400 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono uppercase tracking-[0.28em] text-slate-300">{portfolio.name}</p>
          <p>Built with React, Tailwind CSS, Framer Motion, and Express.</p>
        </div>

        <div className="flex items-center gap-4">
          <a href={portfolio.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github className="h-5 w-5 hover:text-neonBlue" />
          </a>
          <a href={portfolio.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5 hover:text-neonBlue" />
          </a>
          <a href={portfolio.socialLinks.email} aria-label="Email">
            <Mail className="h-5 w-5 hover:text-neonBlue" />
          </a>
        </div>
      </div>

      <div className="app-shell mt-6 text-xs uppercase tracking-[0.3em] text-slate-500">
        © {year} {portfolio.name}. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
