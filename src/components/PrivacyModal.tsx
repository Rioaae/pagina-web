import { useEffect } from 'react';
import { FileText, ShieldCheck, X } from 'lucide-react';
import { INSTITUTIONAL_INFO, WHATSAPP_DISPLAY } from '../data/content';

export type LegalTab = 'terminos' | 'datos';

interface PrivacyModalProps {
  open: boolean;
  activeTab: LegalTab;
  onTabChange: (tab: LegalTab) => void;
  onClose: () => void;
}

export function PrivacyModal({ open, activeTab, onTabChange, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-[680px] flex-col overflow-hidden rounded-[26px] border border-black/10 bg-white text-[#0A0A0A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-black/10 px-6 pt-6 pb-4 sm:px-8 sm:pt-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#CD0F11]">
                Marco legal · {INSTITUTIONAL_INFO.brand}
              </p>
              <h2
                id="legal-modal-title"
                className="mt-1 font-[var(--font-display)] text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#111E4C]"
              >
                {activeTab === 'terminos'
                  ? 'Términos y Condiciones'
                  : 'Tratamiento de Datos Personales'}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ventana legal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#4A5060] transition-colors hover:bg-black/5 hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-[#111E4C]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Tabs inside the Hidden Legal Panel */}
          <div
            role="tablist"
            aria-label="Secciones legales"
            className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F5F5F7] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'terminos'}
              aria-controls="legal-panel-terminos"
              onClick={() => onTabChange('terminos')}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#111E4C] ${
                activeTab === 'terminos'
                  ? 'bg-[#111E4C] text-white shadow-sm'
                  : 'text-[#4A5060] hover:bg-white hover:text-[#0A0A0A]'
              }`}
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Términos y Condiciones</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'datos'}
              aria-controls="legal-panel-datos"
              onClick={() => onTabChange('datos')}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#111E4C] ${
                activeTab === 'datos'
                  ? 'bg-[#111E4C] text-white shadow-sm'
                  : 'text-[#4A5060] hover:bg-white hover:text-[#0A0A0A]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Tratamiento de Datos</span>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
          {activeTab === 'terminos' ? (
            <div
              id="legal-panel-terminos"
              role="tabpanel"
              className="space-y-4 text-sm leading-[1.68] text-[#3A4152]"
            >
              <p>
                El acceso y navegación en el sitio web oficial de{' '}
                <strong>{INSTITUTIONAL_INFO.brand}</strong> (con sedes en Riobamba, Ambato y
                Pelileo, Ecuador) implica la aceptación de los presentes Términos y Condiciones de
                uso.
              </p>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  1. Información académica y alcance
                </h3>
                <p className="mt-1">
                  El contenido publicado sobre nuestra metodología, niveles del Marco Común Europeo
                  (A1–C2), Learning Clubs y preparación para exámenes internacionales (Cambridge,
                  TOEFL e IELTS) tiene carácter informativo. Las condiciones de inscripción,
                  horarios, modalidad y evaluación diagnóstica (Placement Test) se confirman
                  directamente a través de nuestros asesores académicos oficiales.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  2. Certificaciones internacionales
                </h3>
                <p className="mt-1">
                  {INSTITUTIONAL_INFO.brand} brinda formación y preparación académica especializada.
                  Las muestras de certificados mostradas en este sitio son referenciales; la
                  acreditación oficial es emitida exclusivamente por cada organismo examinador
                  correspondiente.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">3. Propiedad intelectual</h3>
                <p className="mt-1">
                  La marca, logotipo, estructura didáctica, libros propios, presentaciones y
                  recursos digitales publicados en este sitio pertenecen a{' '}
                  {INSTITUTIONAL_INFO.brand}. Queda prohibida su reproducción, distribución o uso
                  comercial sin autorización previa por escrito.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  4. Uso adecuado y enlaces de terceros
                </h3>
                <p className="mt-1">
                  El usuario se compromete a proporcionar información veraz al completar el
                  formulario de contacto y a utilizar la plataforma de manera lícita. Los enlaces a
                  WhatsApp, redes sociales y mapas interactivos están sujetos a los términos de cada
                  proveedor, incluidos los{' '}
                  <a
                    href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#111E4C] underline underline-offset-2 hover:text-[#CD0F11]"
                  >
                    Términos de Servicio Adicionales de Google Maps
                  </a>
                  .
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">5. Modificaciones y contacto</h3>
                <p className="mt-1">
                  {INSTITUTIONAL_INFO.brand} podrá actualizar estos términos cuando sea necesario
                  para reflejar mejoras en sus servicios. Para consultas, comunícate al WhatsApp
                  oficial {WHATSAPP_DISPLAY} o en nuestra matriz en Riobamba (Agustín Cascante,
                  entre Av. Canónigo Ramos y Alfredo Gallegos, Sector Los Álamos).
                </p>
              </div>
            </div>
          ) : (
            <div
              id="legal-panel-datos"
              role="tabpanel"
              className="space-y-4 text-sm leading-[1.68] text-[#3A4152]"
            >
              <p>
                En <strong>{INSTITUTIONAL_INFO.brand}</strong> garantizamos la protección de tus
                datos personales conforme a la{' '}
                <strong>Ley Orgánica de Protección de Datos Personales (LOPDP)</strong> vigente en
                la República del Ecuador.
              </p>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">1. Responsable del tratamiento</h3>
                <p className="mt-1">
                  {INSTITUTIONAL_INFO.brand}, con sede matriz en Riobamba (Agustín Cascante, entre
                  Av. Canónigo Ramos y Alfredo Gallegos, Sector Los Álamos) y canal oficial de
                  atención {WHATSAPP_DISPLAY}.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  2. Datos recopilados y finalidad
                </h3>
                <p className="mt-1">
                  Los datos proporcionados voluntariamente (nombre completo, número de WhatsApp,
                  correo electrónico, ciudad, rango de edad y objetivo de aprendizaje) se tratan
                  exclusivamente para brindar orientación académica personalizada, coordinar el
                  Placement Test y responder consultas sobre nuestros programas. No vendemos ni
                  cedemos tus datos a terceros con fines comerciales.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  3. Consentimiento y canal de envío
                </h3>
                <p className="mt-1">
                  El tratamiento se realiza únicamente con tu consentimiento expreso al marcar la
                  casilla del formulario o escribirnos directamente. Cuando el sitio opera sin un
                  servidor CRM externo configurado, tus datos no se almacenan en bases de datos
                  ocultas; se usan únicamente para generar un mensaje prellenado que tú decides
                  enviar a nuestro WhatsApp oficial ({WHATSAPP_DISPLAY}).
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  4. Derechos del titular (ARCO / LOPDP)
                </h3>
                <p className="mt-1">
                  Puedes ejercer en cualquier momento tus derechos de acceso, rectificación,
                  actualización, eliminación, oposición y revocatoria del consentimiento escribiendo
                  al WhatsApp oficial {WHATSAPP_DISPLAY} o acercándote a nuestra sede matriz en
                  Riobamba.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A]">
                  5. Servicios de mapas integrados
                </h3>
                <p className="mt-1">
                  La sección de sedes integra funciones de Google Maps Platform, sujetas a los{' '}
                  <a
                    href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#111E4C] underline underline-offset-2 hover:text-[#CD0F11]"
                  >
                    Términos de Servicio Adicionales de Google Maps
                  </a>{' '}
                  y la{' '}
                  <a
                    href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#111E4C] underline underline-offset-2 hover:text-[#CD0F11]"
                  >
                    Política de Privacidad de Google
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-black/10 bg-[#FAFAFB] px-6 py-4 sm:px-8">
          <span className="text-[11px] text-[#6B7280]">
            Ecuador · LOPDP · {INSTITUTIONAL_INFO.brand}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#111E4C] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#09112D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111E4C]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
