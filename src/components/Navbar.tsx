import React, { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { LAB_INFO } from '../data/labInfo';

interface NavbarProps {
  onBookTest: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'tests', label: 'Our Tests' },
  { id: 'packages', label: 'Health Packages' },
  { id: 'for-men', label: 'For Men' },
  { id: 'for-women', label: 'For Women' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact Us' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onBookTest }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + 120;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    document.body.style.overflow = '';
    setMobileOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E6EAF0] shadow-xs'
            : 'bg-white border-b border-[#E6EAF0]'
        }`}
      >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Supplied Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4512A] rounded-lg"
          aria-label={`${LAB_INFO.brandName} Home`}
        >
          <img
            src="/logo.jpeg"
            alt="Shiv (Ghadge) Diagnosis Lab official logo"
            className="h-9 max-w-[180px] w-auto object-contain sm:h-11 sm:max-w-none lg:h-12"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-[#F4512A] bg-[#FFF3EE]'
                    : 'text-[#172B3A] hover:text-[#F4512A] hover:bg-[#F7F9FC]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBookTest}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#F4512A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC3E18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172B3A] focus-visible:ring-offset-2 cursor-pointer"
          >
            <CalendarCheck size={17} aria-hidden="true" />
            <span>Book a Test</span>
          </button>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="xl:hidden inline-flex items-center justify-center rounded-xl border border-[#E6EAF0] bg-white p-2.5 text-[#172B3A] transition-colors hover:border-[#F4512A] hover:text-[#F4512A] cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Drawer rendered outside header so backdrop-blur never traps fixed positioning */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] flex justify-end bg-[#172B3A]/45 backdrop-blur-xs xl:hidden"
          onClick={() => setMobileOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="flex h-dvh w-full max-w-sm flex-col bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6EAF0] pb-4">
              <img
                src="/logo.jpeg"
                alt="Shiv (Ghadge) Diagnosis Lab logo"
                className="h-9 max-w-[180px] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-[#172B3A] hover:bg-[#F7F9FC] hover:text-[#F4512A] cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X size={24} />
              </button>
            </div>

            <nav
              className="mt-5 flex flex-1 flex-col gap-1.5 overflow-y-auto"
              aria-label="Mobile Navigation Links"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FFF3EE] text-[#F4512A]'
                        : 'text-[#172B3A] hover:bg-[#F7F9FC] hover:text-[#F4512A]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="border-t border-[#E6EAF0] pt-4">
              <button
                type="button"
                onClick={() => {
                  document.body.style.overflow = '';
                  setMobileOpen(false);
                  onBookTest();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F4512A] px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#DC3E18] cursor-pointer"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book a Test</span>
              </button>
              <p className="mt-3 text-center text-xs text-[#526071]">
                {LAB_INFO.operatingHours} • {LAB_INFO.phoneDisplay}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
