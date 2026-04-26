import { motion } from 'framer-motion';
import ExperienceCard from '../components/ExperienceCard';
import SectionHeader from '../components/SectionHeader';
import { portfolio } from '../data/portfolio';

function ExperiencePage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
      className="app-shell pb-20 pt-12"
    >
      <SectionHeader
        eyebrow="Experience"
        title="A timeline of research, teaching, leadership, and delivery."
        description="Each role is preserved from the original site and reorganized into a more readable systems-oriented timeline."
      />

      <section className="relative mt-10 pl-2">
        <div className="absolute bottom-0 left-[1.05rem] top-0 w-px bg-gradient-to-b from-neonBlue via-neonPurple to-transparent" />
        <div className="space-y-8">
          {portfolio.experience.map((item, index) => (
            <ExperienceCard key={`${item.role}-${item.period}`} item={item} index={index} />
          ))}
        </div>
      </section>
    </motion.main>
  );
}

export default ExperiencePage;
