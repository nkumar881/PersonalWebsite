import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { portfolio } from '../data/portfolio';

function ProjectsPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
      className="app-shell pb-20 pt-12"
    >
      <SectionHeader
        eyebrow="Projects"
        title="Selected work across AI, embedded systems, research, and developer tools."
        description="Project cards support external links and image placeholders, so you can swap in screenshots later without changing component structure."
      />

      <section className="grid gap-6 lg:grid-cols-2">
        {portfolio.projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </section>
    </motion.main>
  );
}

export default ProjectsPage;
