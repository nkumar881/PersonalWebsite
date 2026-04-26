import { motion } from 'framer-motion';

function SkillBadge({ label, delay = 0 }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="rounded-2xl border border-neonBlue/15 bg-gradient-to-r from-neonBlue/10 to-neonPurple/10 px-4 py-2 font-mono text-sm text-slate-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]"
    >
      {label}
    </motion.span>
  );
}

export default SkillBadge;
