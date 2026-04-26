import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import SectionHeader from '../components/SectionHeader';

function ContactPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35 }}
      className="app-shell pb-20 pt-12"
    >
      <SectionHeader
        eyebrow="Contact"
        title="Reach out through the form, copy the email, or use the direct links."
        description="The contact page keeps the original email, GitHub, LinkedIn, and manual copy flow while upgrading it to a proper API-backed form."
      />

      <ContactForm />
    </motion.main>
  );
}

export default ContactPage;
