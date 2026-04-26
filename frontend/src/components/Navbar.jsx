import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { portfolio } from '../data/portfolio';

const links = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

function linkClasses({ isActive }) {
  return [
    'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
    isActive
      ? 'bg-neonBlue/15 text-neonBlue shadow-neon'
      : 'text-slate-300 hover:bg-white/5 hover:text-white',
  ].join(' ');
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="app-shell flex items-center justify-between py-4">
        <NavLink
          to="/about"
          className="font-mono text-sm uppercase tracking-[0.35em] text-slate-100"
          onClick={() => setOpen(false)}
        >
          {portfolio.name}
        </NavLink>

        <button
          type="button"
          className="rounded-full border border-white/10 p-2 text-slate-200 md:hidden"
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {open ? (
        <nav className="app-shell flex flex-col gap-2 pb-4 md:hidden">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses} onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

export default Navbar;
