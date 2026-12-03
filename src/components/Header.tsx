import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Instagram, Menu, X } from 'lucide-react';
import { BRAND } from '../data/brand';

export type NavTarget = 'home' | 'fleet' | 'about' | 'contact';

const NAV: { id: NavTarget; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'fleet', label: 'Our Fleet' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/** Offizielles KVS-Rents-Logo (unverändert, nur rund freigestellt). */
function Logo() {
  return (
    <span className="logo">
      <img
        src={`${import.meta.env.BASE_URL}assets/brand/kvs-rents-logo-256.webp`}
        srcSet={`${import.meta.env.BASE_URL}assets/brand/kvs-rents-logo-256.webp 1x, ${import.meta.env.BASE_URL}assets/brand/kvs-rents-logo-512.png 2x`}
        alt={`${BRAND.name} Logo`}
        width={64}
        height={64}
        className="logo-img"
        decoding="async"
      />
    </span>
  );
}

/** Instagram-Icon – nur verlinkt, wenn die offizielle URL hinterlegt ist. */
export function InstagramLink({ className = '' }: { className?: string }) {
  if (!BRAND.instagramUrl) {
    return (
      <span className={`ig-link is-disabled ${className}`} aria-label="Instagram (Link folgt)" title="Instagram-Link folgt">
        <Instagram size={18} strokeWidth={1.5} />
      </span>
    );
  }
  return (
    <a
      className={`ig-link ${className}`}
      href={BRAND.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${BRAND.name} auf Instagram (öffnet in neuem Tab)`}
      title={`@${BRAND.instagramHandle} auf Instagram`}
    >
      <Instagram size={18} strokeWidth={1.5} />
    </a>
  );
}

export function Header({ active, onNavigate }: { active: NavTarget; onNavigate: (t: NavTarget) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <button className="logo-btn" onClick={() => onNavigate('home')} aria-label={`${BRAND.name} – zur Startseite`}>
        <Logo />
      </button>
      <div className="header-right">
        <nav className="nav-desktop">
          {NAV.map((n) => (
            <button key={n.id} className={`nav-link${active === n.id ? ' active' : ''}`} onClick={() => onNavigate(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>
        <InstagramLink />
        <button className="nav-toggle" onClick={() => setOpen((o) => !o)} aria-label="Menü" aria-expanded={open}>
          {open ? <X size={20} strokeWidth={1.4} /> : <Menu size={20} strokeWidth={1.4} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="nav-mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {NAV.map((n) => (
              <button key={n.id} className="nav-link" onClick={() => { setOpen(false); onNavigate(n.id); }}>
                {n.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
