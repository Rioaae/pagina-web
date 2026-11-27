import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  navTheme: 'dark' | 'light';
  onStartClick: () => void;
}

export function Navbar({ activeSection, navTheme, onStartClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isLight = navTheme === 'light';

  const headerSurface = isLight
    ? 'bg-[#EAECEF]/82 text-[#0A0A0A] border-black/10'
    : 'bg-[#1A1D24]/72 text-white border-white/12';

  const linkIdle = isLight
    ? 'text-[#0A0A0A]/75 hover:text-[#0A0A0A]'
    : 'text-white/75 hover:text-white';

  const linkActive = isLight ? 'text-[#0A0A0A] font-semibold' : 'text-white font-semibold';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${headerSurface}`}
    >
      <div className="mx-auto flex h-14 sm:h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand emblem & wordmark */}
        <a
          href="#inicio"
          aria-label="All American English — Inicio"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CD0F11]"
        >
          <BrandLogo surface={isLight ? 'light' : 'dark'} />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7 text-[13px] font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CD0F11] ${
                  isActive ? linkActive : linkIdle
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#CD0F11] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartClick();
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-[12px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111E4C] ${
              isLight
                ? 'bg-[#111E4C] hover:bg-[#09112D]'
                : 'border border-white/20 bg-[#111E4C] hover:bg-[#1A2E6F]'
            }`}
          >
            Quiero empezar
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden transition-colors focus-visible:outline-2 focus-visible:outline-[#CD0F11] ${
              isLight ? 'text-[#0A0A0A] hover:bg-black/5' : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={`border-t lg:hidden backdrop-blur-2xl ${
            isLight
              ? 'border-black/10 bg-[#F5F5F7]/96 text-[#0A0A0A]'
              : 'border-white/10 bg-[#0A0A0A]/96 text-white'
          }`}
        >
          <nav aria-label="Navegación móvil" className="mx-auto flex max-w-[1280px] flex-col px-5 py-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center justify-between border-b text-[15px] font-medium transition-colors ${
                  isLight ? 'border-black/8 hover:text-[#CD0F11]' : 'border-white/10 hover:text-white'
                } ${activeSection === item.id ? 'text-[#CD0F11] font-semibold' : ''}`}
              >
                <span>{item.label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartClick();
              }}
              className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#CD0F11] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B00C0E]"
            >
              Quiero empezar
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
