import { INSTITUTIONAL_INFO, NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface SiteFooterProps {
  onOpenPrivacy: () => void;
}

export function SiteFooter({ onOpenPrivacy }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      data-section-theme="dark"
      className="border-t border-white/10 bg-[#0A0A0A] py-8 text-white/65"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <BrandLogo surface="dark" />
            <p className="mt-2 text-xs text-white/55">
              Formación profesional en inglés · Ecuador · {INSTITUTIONAL_INFO.since}.
            </p>
          </div>

          <nav aria-label="Navegación de pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-white/70 transition-colors hover:text-white"
            >
              Política de Privacidad
            </button>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} All American English. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-4">
            {INSTITUTIONAL_INFO.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
