import { useEffect } from 'react';
import { X } from 'lucide-react';
import { INSTITUTIONAL_INFO, WHATSAPP_DISPLAY } from '../data/content';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-[600px] overflow-y-auto rounded-[24px] bg-white p-6 sm:p-8 text-[#0A0A0A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#CD0F11]">
              All American English
            </p>
            <h2 id="privacy-modal-title" className="mt-1 text-xl font-extrabold text-[#111E4C]">
              Política de Privacidad y Tratamiento de Datos
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar política de privacidad"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#4A5060] transition-colors hover:bg-black/5 hover:text-[#0A0A0A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#3A4152]">
          <p>
            En <strong>{INSTITUTIONAL_INFO.brand}</strong> respetamos tu privacidad y protegemos
            los datos personales que nos proporcionas voluntariamente a través de nuestros canales
            de contacto.
          </p>
          <p>
            <strong>Finalidad del tratamiento:</strong> La información solicitada (nombre completo,
            número de WhatsApp, correo electrónico, ciudad, rango de edad y objetivo de aprendizaje)
            se utiliza exclusivamente para brindarte orientación académica, coordinar una evaluación
            diagnóstica y responder tus consultas sobre nuestros programas.
          </p>
          <p>
            <strong>Canal de envío:</strong> Cuando el sitio opera sin un servidor CRM externo
            configurado, tus datos no se almacenan en bases de datos ocultas; se utilizan únicamente
            para generar un mensaje prellenado que tú decides enviar voluntariamente a nuestro
            WhatsApp oficial ({WHATSAPP_DISPLAY}).
          </p>
          <p>
            <strong>Tus derechos:</strong> Puedes solicitar en cualquier momento la actualización,
            rectificación o eliminación de tus datos comunicándote con nuestra matriz en{' '}
            {INSTITUTIONAL_INFO.headquarters.city} ({INSTITUTIONAL_INFO.headquarters.address}) o al
            WhatsApp oficial {WHATSAPP_DISPLAY}.
          </p>
          <p>
            <strong>Mapas interactivos:</strong> La sección de ubicaciones de sedes integra
            funciones de Google Maps Platform y está sujeta a los{' '}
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

        <div className="mt-6 flex justify-end border-t border-black/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#111E4C] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#09112D]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
