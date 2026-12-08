import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full z-50 top-0 border-b border-white/10 bg-[#0c0c0c]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-8 h-16">
        <a
          href="#"
          onClick={closeMenu}
          className="font-bebas text-2xl tracking-widest text-accent"
        >
          DAVID.G
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] text-gray-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-4 py-2 border border-white/10 rounded-full hover:bg-white/5 hover:border-accent-dark transition"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden text-gray-400 hover:text-accent transition p-2 cursor-pointer"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Smooth Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-[#0c0c0c]/95 backdrop-blur-xl ${
          isOpen
            ? 'max-h-96 opacity-100 border-t border-white/10'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-6xl mx-auto px-8 py-6 flex flex-col space-y-5 text-xs uppercase tracking-[0.2em] text-gray-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="hover:text-white transition py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="w-fit px-5 py-2.5 border border-white/10 rounded-full text-accent hover:bg-white/5 hover:border-accent-dark transition"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}