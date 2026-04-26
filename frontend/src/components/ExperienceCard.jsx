import { motion } from 'framer-motion';

function ExperienceCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative ml-6 rounded-3xl border border-white/10 bg-slate-950/55 p-6 shadow-card backdrop-blur-xl"
    >
      <div className="absolute -left-[2.05rem] top-8 h-4 w-4 rounded-full border-4 border-night bg-neonBlue shadow-[0_0_24px_rgba(56,189,248,0.8)]" />
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-neonBlue">{item.period}</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
      <p className="mt-1 text-base text-slate-400">{item.organization}</p>

      <ul className="mt-5 space-y-3 text-slate-300">
        {item.summary.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-neonBlue" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2">
        {item.tech.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs uppercase tracking-[0.18em] text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export default ExperienceCard;
