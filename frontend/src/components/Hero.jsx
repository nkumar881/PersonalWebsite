import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';

function Hero() {
  return (
    <section className="grid gap-8 pb-16 pt-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="inline-flex rounded-full border border-neonBlue/25 bg-neonBlue/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.35em] text-neonBlue">
          Systems • Networking • AI
        </div>

        <div className="space-y-4">
          <p className="font-mono text-sm uppercase tracking-[0.35em] text-slate-400">Nikhil Kumar</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Futuristic engineering portfolio built around code, research, and execution.
          </h1>
          <p className="max-w-2xl text-lg text-slate-300">{portfolio.intro}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-neonBlue px-5 py-3 font-medium text-slate-950 transition hover:bg-sky-300"
          >
            Explore Projects
            <ArrowRight size={18} />
          </Link>

          <a
            href={portfolio.socialLinks.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-medium text-white transition hover:border-neonBlue/40 hover:bg-white/10"
          >
            <Download size={18} />
            View Resume
          </a>
        </div>

        <div className="flex flex-wrap gap-6 pt-2 text-sm text-slate-400">
          <a className="inline-flex items-center gap-2 hover:text-neonBlue" href={portfolio.socialLinks.github} target="_blank" rel="noreferrer">
            <Github size={16} />
            GitHub
          </a>
          <a className="inline-flex items-center gap-2 hover:text-neonBlue" href={portfolio.socialLinks.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={16} />
            LinkedIn
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="section-card neon-border code-grid relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-neonBlue/10 via-transparent to-neonPurple/10" />
        <div className="relative space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.32em] text-neonBlue">Current Build</p>
              <p className="mt-2 text-2xl font-semibold text-white">{portfolio.title}</p>
            </div>
            <div className="h-3 w-3 rounded-full bg-neonGreen shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
          </div>

          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 font-mono text-sm text-slate-300">
            <p>{'> focus_areas = ['}</p>
            {portfolio.focusAreas.map((area) => (
              <p key={area} className="pl-4 text-neonBlue">
                "{area}",
              </p>
            ))}
            <p>{']'}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {portfolio.stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-slate-500">{stat.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
