import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import { portfolio } from '../data/portfolio';

function AboutPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
      className="app-shell pb-20"
    >
      <Hero />

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="section-card neon-border">
          <SectionHeader
            eyebrow="About"
            title="Built for systems that need to work in the real world."
            description="The current site content has been preserved and tightened, with typo fixes and a more deliberate technical narrative."
          />

          <div className="space-y-5 text-slate-300">
            {portfolio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="section-card neon-border">
            <SectionHeader
              eyebrow="Focus Areas"
              title="What I’m actively pursuing"
              description="Intersections where software depth, systems thinking, and measurable performance all matter."
            />

            <div className="grid gap-3">
              {portfolio.focusAreas.map((area) => (
                <div key={area} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 font-medium text-white">
                  {area}
                </div>
              ))}
            </div>
          </div>

          <div className="section-card code-grid">
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-neonBlue">Profile Snapshot</p>
            <div className="mt-5 grid gap-4">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500">Education</p>
                <p className="mt-2 text-lg text-white">{portfolio.university}</p>
                <p className="text-slate-400">Computer Engineering major, Data Science minor</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500">Graduation</p>
                <p className="mt-2 text-lg text-white">{portfolio.graduation}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-500">Current GPA</p>
                <p className="mt-2 text-lg text-white">{portfolio.gpa}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}

export default AboutPage;
