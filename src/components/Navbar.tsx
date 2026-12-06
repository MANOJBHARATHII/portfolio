import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, Menu, X } from 'lucide-react';
import { navItems, profileData } from '../data/profile';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id).concat('contact');
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-[1440px]">
      <div className="relative flex h-16 items-center justify-between border-2 border-ink bg-canvas shadow-brutal">
        {/* Brand */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="nav-animate flex h-full items-center gap-2.5 border-r-2 border-ink bg-lime px-4 sm:px-5 font-bold tracking-wider text-ink transition-colors hover:bg-[#c5f96d]"
          aria-label="Manoj S Home"
        >
          <span className="grid h-7 w-7 place-items-center border-2 border-ink bg-white">
            <Code2 size={16} strokeWidth={2.2} />
          </span>
          <span className="text-xs sm:text-sm font-bold tracking-[0.08em]">
            MANOJ<span className="text-ink/60">.DEV</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2 px-4">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-animate px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] transition-all border-2 ${
                  isActive
                    ? 'border-ink bg-lime text-ink shadow-[2px_2px_0_#111111]'
                    : 'border-transparent text-ink hover:border-ink hover:bg-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex h-full items-center">
          <a
            href="#contact"
            onClick={handleNavClick}
            className={`nav-animate flex h-full items-center gap-2 border-l-2 border-ink px-4 sm:px-6 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
              activeSection === 'contact'
                ? 'bg-pink text-ink'
                : 'bg-purple text-white hover:bg-[#663de6]'
            }`}
          >
            <span>CONTACT ME</span>
            <ArrowUpRight size={15} strokeWidth={2.3} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="grid h-full w-14 place-items-center border-l-2 border-ink bg-white text-ink transition-colors hover:bg-lime lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="absolute left-[-2px] right-[-2px] top-[62px] z-50 flex flex-col border-2 border-ink bg-canvas p-4 shadow-brutal-md lg:hidden"
          >
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60">
              {profileData.brand} // NAVIGATION
            </div>
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between border-2 border-ink px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
                      isActive ? 'bg-lime text-ink' : 'bg-white text-ink hover:bg-pink/30'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={15} />
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
