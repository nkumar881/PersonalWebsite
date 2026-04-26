import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import SkillBadge from '../components/SkillBadge';
import { portfolio } from '../data/portfolio';

function SkillsPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
      className="app-shell pb-20 pt-12"
    >
      <SectionHeader
        eyebrow="Skills"
        title="Technical toolbox organized by how the work gets done."
        description="The old site content is retained, typo fixes are applied, and the layout is upgraded into categorized animated badges."
      />

      <section className="grid gap-6 lg:grid-cols-2">
        {portfolio.skillGroups.map((group) => (
          <article key={group.title} className="section-card neon-border">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neonBlue">{group.title}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {group.items.map((item, index) => (
                <SkillBadge key={item} label={item} delay={index * 0.03} />
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="section-card mt-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neonBlue">Relevant Coursework</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {portfolio.coursework.map((course, index) => (
            <SkillBadge key={course} label={course} delay={index * 0.03} />
          ))}
        </div>
      </section>
    </motion.main>
  );
}

export default SkillsPage;
