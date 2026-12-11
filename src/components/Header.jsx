import { useState, useEffect } from 'react';
import { List, X } from '@phosphor-icons/react';
import WauLogo from './WauLogo';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'History', href: '#history' },
  { label: 'Vision', href: '#vision' },
  { label: 'Committee', href: '#committee' },
  { label: 'Festival 2027', href: '#festival' },
  { label: 'Join', href: '#join' },
];

export default function Header({ onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Main Navy Header Bar */}
      <div className="bg-navy text-paper border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-yellow"
            aria-label="Rantau UK home"
          >
            <WauLogo className="wau-brand-mark w-8 h-8 shrink-0" />
            <span className="font-display font-bold text-lg tracking-tight whitespace-nowrap">
              Rantau UK
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-paper/80"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link-sweep hover:text-yellow transition-colors duration-150 py-1 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('join')}
              className="btn-tactile-outline-dark hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 rounded-[6px] border border-paper/25 text-paper text-sm font-medium hover:border-yellow hover:text-yellow cursor-pointer whitespace-nowrap"
            >
              Join — free
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('tickets', 'Early bird')}
              className="btn-tactile-yellow inline-flex items-center justify-center px-3.5 sm:px-4 py-1.5 rounded-[6px] bg-yellow text-navy text-xs sm:text-sm font-bold hover:bg-yellow/95 cursor-pointer whitespace-nowrap"
            >
              Get tickets
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-paper/20 text-paper hover:border-yellow cursor-pointer"
            >
              {menuOpen ? <X size={18} weight="bold" aria-hidden="true" /> : <List size={18} weight="bold" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mandatory Demo Content Ribbon (Yellow on Navy text contrast) */}
      <div
        role="note"
        className="bg-yellow text-navy border-b border-navy/15 px-4 py-1.5 text-center text-xs font-semibold tracking-tight flex items-center justify-center gap-2"
      >
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-red shrink-0" aria-hidden="true" />
        <span>Demo content — fictional organisation (WEB &apos;26 hackathon)</span>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        hidden={!menuOpen}
        className="lg:hidden bg-navy text-paper border-b border-white/15 px-4 py-4"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-base font-medium hover:text-yellow transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenModal('join');
              }}
              className="flex-1 py-2.5 rounded-[6px] border border-paper/25 text-paper text-sm font-semibold cursor-pointer"
            >
              Join Rantau UK — it&apos;s free
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
