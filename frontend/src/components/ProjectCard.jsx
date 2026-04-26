import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';

function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group section-card neon-border flex h-full flex-col overflow-hidden"
    >
      <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-neonBlue/10 via-slate-900 to-neonPurple/10 p-6">
        <div className="flex h-40 items-end rounded-xl border border-white/10 bg-slate-950/60 p-4 transition duration-300 group-hover:scale-[1.02] group-hover:border-neonBlue/30">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-400">{project.imageLabel}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="mb-4">
          <h3 className="text-2xl font-semibold text-white">
            {project.title}
            {project.subtitle ? <span className="ml-2 text-sm font-normal text-slate-400">({project.subtitle})</span> : null}
          </h3>
          <p className="mt-3 text-slate-300">{project.description}</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-neonBlue/15 bg-neonBlue/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-neonBlue"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-neonBlue/40 hover:text-neonBlue"
            >
              <Github size={16} />
              GitHub
            </a>
          ) : null}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
            >
              <ArrowUpRight size={16} />
              Demo
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
