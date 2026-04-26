import { motion } from 'framer-motion';
import { Download, Eye } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { portfolio } from '../data/portfolio';

function ResumePage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
      className="app-shell pb-20 pt-12"
    >
      <SectionHeader
        eyebrow="Resume"
        title="Resume preview, download, and call-to-action in one place."
        description="The original PDF link has been preserved and mapped into the new project under the frontend public assets folder."
      />

      <section className="section-card neon-border">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">{portfolio.name} Resume</h3>
            <p className="mt-2 text-slate-300">Open the PDF in a new tab or download it directly.</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={portfolio.socialLinks.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-neonBlue px-5 py-3 font-medium text-slate-950 transition hover:bg-sky-300"
            >
              <Eye size={18} />
              View PDF
            </a>
            <a
              href={portfolio.socialLinks.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-medium text-white transition hover:border-neonBlue/40 hover:bg-white/10"
            >
              <Download size={18} />
              Download
            </a>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70">
          <iframe title="Nikhil Kumar Resume" src={portfolio.socialLinks.resume} className="h-[700px] w-full" />
        </div>
      </section>
    </motion.main>
  );
}

export default ResumePage;
