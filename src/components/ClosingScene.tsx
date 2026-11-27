import { INSTITUTIONAL_INFO, NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandLogo';
import type { LegalTab } from './PrivacyModal';

interface SiteFooterProps {
  onOpenLegal: (tab: LegalTab) => void;
}

export function SiteFooter({ onOpenLegal }: SiteFooterProps) {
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
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p>© {year} All American English. Todos los derechos reservados.</p>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terminos')}
              className="text-white/55 transition-colors hover:text-white"
            >
              Términos y Condiciones
            </button>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('datos')}
              className="text-white/55 transition-colors hover:text-white"
            >
              Tratamiento de Datos
            </button>
          </div>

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
