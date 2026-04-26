import { Copy, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { portfolio } from '../data/portfolio';

const initialState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001';

function ContactForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    return formData.name.trim() && formData.email.trim() && formData.message.trim();
  }, [formData]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setStatus({ type: 'success', message: `Copied ${portfolio.email} to clipboard.` });
    } catch {
      setStatus({ type: 'error', message: 'Clipboard access failed. Use the email link below instead.' });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!canSubmit) {
      setStatus({ type: 'error', message: 'Name, email, and message are required.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to send message.');
      }

      setStatus({ type: 'success', message: payload.message || 'Message sent successfully.' });
      setFormData(initialState);
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Something went wrong.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form onSubmit={handleSubmit} className="section-card neon-border space-y-5">
        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-slate-400" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-neonBlue/50"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-slate-400" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-neonBlue/50"
            required
          />
        </div>

        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-slate-400" htmlFor="subject">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="What are you reaching out about?"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-neonBlue/50"
          />
        </div>

        <div>
          <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-slate-400" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            rows="6"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-neonBlue/50"
            required
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-neonBlue px-5 py-3 font-medium text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Send size={16} />
            {submitting ? 'Sending...' : 'Send Message'}
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 font-medium text-white transition hover:border-neonBlue/40 hover:bg-white/10"
          >
            <Copy size={16} />
            Copy Email
          </button>
        </div>

        {status.message ? (
          <p className={status.type === 'success' ? 'text-sm text-emerald-400' : 'text-sm text-rose-400'}>{status.message}</p>
        ) : null}
      </form>

      <div className="space-y-6">
        <div className="section-card neon-border">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neonBlue">Direct Contact</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Let’s build something technical and useful.</h3>
          <p className="mt-3 text-slate-300">
            The form posts to the Express backend. If email delivery is not configured, the API still validates the request and accepts the message.
          </p>
        </div>

        <div className="section-card space-y-4">
          <a href={`mailto:${portfolio.email}`} className="block rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-neonBlue/40">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">Email</p>
            <p className="mt-2 text-lg text-white">{portfolio.email}</p>
          </a>
          <a href={portfolio.socialLinks.github} target="_blank" rel="noreferrer" className="block rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-neonBlue/40">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">GitHub</p>
            <p className="mt-2 text-lg text-white">github.com/nkumar881</p>
          </a>
          <a href={portfolio.socialLinks.linkedin} target="_blank" rel="noreferrer" className="block rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-neonBlue/40">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">LinkedIn</p>
            <p className="mt-2 text-lg text-white">linkedin.com/in/nikhilkumar631</p>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;
