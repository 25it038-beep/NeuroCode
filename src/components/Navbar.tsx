import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NeuroLogo } from './NeuroLogo';
import { NEURO_URLS } from '../config/urls';

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/82 backdrop-blur-xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Left: Brand logo */}
        <a
          href="#top"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-md whitespace-nowrap shrink-0"
          aria-label="NEURO Code home"
        >
          <NeuroLogo />
        </a>

        {/* Center: Primary navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] text-[#A8A59D] hover:text-[#F5F4F0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={NEURO_URLS.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 text-[13.5px] font-medium text-[#D2CFC7] hover:text-[#F5F4F0] border border-white/[0.1] hover:border-[#D6B46A]/40 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
          >
            Documentation
          </a>
          <a
            href={NEURO_URLS.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-[13.5px] font-semibold text-[#0A0804] bg-gradient-to-b from-[#ECD49D] to-[#C9A457] hover:from-[#F4E1B6] hover:to-[#D6B46A] rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(214,180,106,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3E0B0]"
          >
            Launch NEURO Code
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-[#0D0D10] text-[#F5F4F0] hover:border-[#D6B46A]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-b border-white/[0.08] bg-[#08080A]/95 backdrop-blur-xl px-5 pb-6 pt-3"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="py-3 text-[15px] text-[#D8D5CD] hover:text-[#D6B46A] border-b border-white/[0.05] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={NEURO_URLS.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3 text-center text-[14px] font-medium text-[#E8E5DC] border border-white/[0.12] rounded-lg hover:border-[#D6B46A]/40 transition-colors"
              >
                Documentation
              </a>
              <a
                href={NEURO_URLS.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3 text-center text-[14px] font-semibold text-[#0A0804] bg-gradient-to-b from-[#ECD49D] to-[#C9A457] rounded-lg"
              >
                Launch NEURO Code
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
