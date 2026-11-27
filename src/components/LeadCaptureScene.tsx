import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Loader2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  AGE_RANGES,
  INSTITUTIONAL_INFO,
  LEAD_GOALS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER_E164,
  createDirectWhatsAppUrl,
} from '../data/content';
import {
  buildLeadFingerprint,
  buildPrefilledWhatsAppMessage,
  buildPrefilledWhatsAppUrl,
  checkDuplicateSubmission,
  validateLeadForm,
  type DuplicateGuardState,
  type LeadFieldErrorMap,
  type LeadFormValues,
} from '../utils/leadForm';

import type { LegalTab } from './PrivacyModal';

interface LeadCaptureSceneProps {
  preselectedGoal?: string | null;
  onOpenLegal: (tab: LegalTab) => void;
}

const INITIAL_VALUES: LeadFormValues = {
  fullName: '',
  whatsapp: '',
  email: '',
  city: '',
  ageRange: '',
  goal: '',
  consent: false,
};

interface SubmissionState {
  mode: 'webhook' | 'whatsapp-handoff';
  whatsappUrl: string;
  previewMessage: string;
  submittedName: string;
}

export function LeadCaptureScene({ preselectedGoal, onOpenLegal }: LeadCaptureSceneProps) {
  const [values, setValues] = useState<LeadFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LeadFieldErrorMap>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState | null>(null);
  const [copied, setCopied] = useState(false);
  const [guard, setGuard] = useState<DuplicateGuardState>({
    lastFingerprint: null,
    lastSubmittedAtMs: 0,
  });

  useEffect(() => {
    if (preselectedGoal) {
      setValues((prev) => ({ ...prev, goal: preselectedGoal }));
      setErrors((prev) => ({ ...prev, goal: undefined }));
    }
  }, [preselectedGoal]);

  const updateField = <K extends keyof LeadFormValues>(field: K, value: LeadFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setGlobalError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setGlobalError(null);

    const validation = validateLeadForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setGlobalError('Por favor revisa los campos marcados antes de continuar.');
      return;
    }

    const nowMs = Date.now();
    const duplicateCheck = checkDuplicateSubmission(values, guard, nowMs);
    if (duplicateCheck.blocked) {
      setGlobalError(duplicateCheck.reason ?? 'Esta solicitud ya fue procesada recientemente.');
      return;
    }

    setIsSubmitting(true);

    const whatsappUrl = buildPrefilledWhatsAppUrl(values, WHATSAPP_NUMBER_E164);
    const previewMessage = buildPrefilledWhatsAppMessage(values);
    const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL?.trim();

    try {
      if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...values,
            source: 'all-american-english-web',
            submittedAt: new Date(nowMs).toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        setGuard({
          lastFingerprint: buildLeadFingerprint(values),
          lastSubmittedAtMs: nowMs,
        });
        setSubmission({
          mode: 'webhook',
          whatsappUrl,
          previewMessage,
          submittedName: values.fullName.trim(),
        });
      } else {
        // Honest fallback: no simulated database storage when no backend/CRM webhook is configured
        await new Promise((resolve) => window.setTimeout(resolve, 320));
        setGuard({
          lastFingerprint: buildLeadFingerprint(values),
          lastSubmittedAtMs: nowMs,
        });
        setSubmission({
          mode: 'whatsapp-handoff',
          whatsappUrl,
          previewMessage,
          submittedName: values.fullName.trim(),
        });
      }
    } catch {
      setGlobalError(
        'No fue posible conectar con el servidor de registro en este momento. Puedes enviar tu solicitud directamente por WhatsApp con el mensaje prellenado.',
      );
      setSubmission({
        mode: 'whatsapp-handoff',
        whatsappUrl,
        previewMessage,
        submittedName: values.fullName.trim(),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contacto"
      data-section-theme="light"
      aria-label="Formulario de contacto y registro"
      className="relative scroll-mt-16 bg-white py-14 sm:py-20 text-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          {/* Left column: Concise Value Proposition + Direct WhatsApp & Socials */}
          <div className="lg:sticky lg:top-24">
            <p className="text-[13px] font-semibold tracking-[0.08em] text-[#CD0F11]">
              Da el primer paso
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,4.2vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#0A0A0A]">
              Da forma a tu{' '}
              <span className="font-editorial text-[1.08em] font-normal text-[#111E4C]">
                próximo paso.
              </span>
            </h2>
            <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.6] text-[#525866]">
              Déjanos tus datos y un asesor te orientará según tu objetivo.
            </p>

            {/* Direct WhatsApp Anchor */}
            <div className="mt-7 border-y border-black/10 py-5">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#CD0F11]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Atención directa</h3>
                  <p className="mt-1 font-[var(--font-mono)] text-sm font-semibold tabular-nums text-[#111E4C]">
                    {WHATSAPP_DISPLAY}
                  </p>
                  <a
                    href={createDirectWhatsAppUrl(
                      'Hola, quiero recibir asesoría sobre la experiencia en All American English.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111E4C] transition-colors hover:text-[#1D3582] hover:underline"
                  >
                    <span>Escribir directamente por WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {INSTITUTIONAL_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${social.label} (${social.handle})`}
                  aria-label={`Visitar ${social.label} oficial de All American English (${social.handle})`}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/12 bg-[#F5F5F7] text-[#111E4C] transition-all duration-150 hover:border-[#111E4C] hover:bg-[#111E4C] hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111E4C]"
                >
                  {social.label === 'Instagram' && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  )}
                  {social.label === 'Facebook' && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M13.5 21v-8.2h2.75l.42-3.2H13.5V7.55c0-.93.26-1.56 1.6-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.4v3.2h2.76V21h3.34z" />
                    </svg>
                  )}
                  {social.label === 'TikTok' && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.047.87.14V9.4a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3.15 15.7a6.34 6.34 0 0 0 10.86 4.43A6.28 6.28 0 0 0 15.82 15.7V8.78a8.18 8.18 0 0 0 4.77 1.52V6.86a4.85 4.85 0 0 1-1-.17z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Minimalist Lead Capture Form */}
          <div className="rounded-[28px] border border-black/8 bg-[#F5F5F7] p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {globalError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-[#CD0F11]/25 bg-[#CD0F11]/8 p-4 text-sm text-[#8F0A0C]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#CD0F11]" aria-hidden="true" />
                  <span>{globalError}</span>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                {/* 1. Nombre completo */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="lead-fullName"
                    className="block text-[13px] font-semibold text-[#0A0A0A]"
                  >
                    Nombre completo
                  </label>
                  <input
                    id="lead-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. María José Paredes"
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0A0A0A] placeholder:text-[#8E95A5] transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-[#CD0F11] ring-2 ring-[#CD0F11]/15'
                        : 'border-black/12 focus:border-[#111E4C]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="err-fullName" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* 2. Número de WhatsApp */}
                <div>
                  <label
                    htmlFor="lead-whatsapp"
                    className="block text-[13px] font-semibold text-[#0A0A0A]"
                  >
                    Número de WhatsApp
                  </label>
                  <input
                    id="lead-whatsapp"
                    name="whatsapp"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Ej. 0962739768"
                    value={values.whatsapp}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={errors.whatsapp ? 'err-whatsapp' : undefined}
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0A0A0A] placeholder:text-[#8E95A5] transition-colors focus:outline-none ${
                      errors.whatsapp
                        ? 'border-[#CD0F11] ring-2 ring-[#CD0F11]/15'
                        : 'border-black/12 focus:border-[#111E4C]'
                    }`}
                  />
                  {errors.whatsapp && (
                    <p id="err-whatsapp" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.whatsapp}</span>
                    </p>
                  )}
                </div>

                {/* 3. Correo electrónico */}
                <div>
                  <label
                    htmlFor="lead-email"
                    className="block text-[13px] font-semibold text-[#0A0A0A]"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="lead-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="nombre@correo.com"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0A0A0A] placeholder:text-[#8E95A5] transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-[#CD0F11] ring-2 ring-[#CD0F11]/15'
                        : 'border-black/12 focus:border-[#111E4C]'
                    }`}
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* 4. Ciudad */}
                <div>
                  <label
                    htmlFor="lead-city"
                    className="block text-[13px] font-semibold text-[#0A0A0A]"
                  >
                    Ciudad
                  </label>
                  <input
                    id="lead-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Ej. Riobamba, Ambato, Pelileo..."
                    value={values.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={errors.city ? 'err-city' : undefined}
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0A0A0A] placeholder:text-[#8E95A5] transition-colors focus:outline-none ${
                      errors.city
                        ? 'border-[#CD0F11] ring-2 ring-[#CD0F11]/15'
                        : 'border-black/12 focus:border-[#111E4C]'
                    }`}
                  />
                  {errors.city && (
                    <p id="err-city" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.city}</span>
                    </p>
                  )}
                </div>

                {/* 5. Edad o rango de edad */}
                <div>
                  <label
                    htmlFor="lead-ageRange"
                    className="block text-[13px] font-semibold text-[#0A0A0A]"
                  >
                    Edad o rango de edad
                  </label>
                  <select
                    id="lead-ageRange"
                    name="ageRange"
                    value={values.ageRange}
                    onChange={(e) => updateField('ageRange', e.target.value)}
                    aria-invalid={Boolean(errors.ageRange)}
                    aria-describedby={errors.ageRange ? 'err-ageRange' : undefined}
                    className={`mt-2 min-h-[46px] w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-[#0A0A0A] transition-colors focus:outline-none ${
                      errors.ageRange
                        ? 'border-[#CD0F11] ring-2 ring-[#CD0F11]/15'
                        : 'border-black/12 focus:border-[#111E4C]'
                    }`}
                  >
                    <option value="">Selecciona una opción</option>
                    {AGE_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                  {errors.ageRange && (
                    <p id="err-ageRange" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.ageRange}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* 6. ¿Qué te gustaría lograr aprendiendo inglés? */}
              <fieldset>
                <legend className="text-[13px] font-semibold text-[#0A0A0A]">
                  ¿Qué te gustaría lograr aprendiendo inglés?
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {LEAD_GOALS.map((goalOption) => {
                    const isChecked = values.goal === goalOption;
                    return (
                      <button
                        key={goalOption}
                        type="button"
                        onClick={() => updateField('goal', goalOption)}
                        aria-pressed={isChecked}
                        className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-[13px] font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#CD0F11] ${
                          isChecked
                            ? 'border-[#111E4C] bg-[#111E4C] text-white'
                            : 'border-black/10 bg-white text-[#0A0A0A] hover:border-[#111E4C]/40'
                        }`}
                      >
                        <span>{goalOption}</span>
                        {isChecked && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF7B7D]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
                {errors.goal && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.goal}</span>
                  </p>
                )}
              </fieldset>

              {/* Privacy & Data Treatment Consent */}
              <div>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    id="lead-consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => updateField('consent', e.target.checked)}
                    aria-invalid={Boolean(errors.consent)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-black/25 accent-[#CD0F11]"
                  />
                  <span className="text-xs leading-relaxed text-[#4A5060]">
                    Acepto los{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('terminos')}
                      className="font-semibold text-[#111E4C] underline underline-offset-2 hover:text-[#CD0F11]"
                    >
                      Términos y Condiciones
                    </button>{' '}
                    y autorizo el{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('datos')}
                      className="font-semibold text-[#111E4C] underline underline-offset-2 hover:text-[#CD0F11]"
                    >
                      Tratamiento de Datos
                    </button>{' '}
                    de All American English.
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#CD0F11]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.consent}</span>
                  </p>
                )}
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#111E4C] px-7 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-white transition-all duration-150 hover:bg-[#09112D] disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111E4C]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Preparando tu solicitud...</span>
                  </>
                ) : (
                  <>
                    <span>QUIERO CONOCER MI EXPERIENCIA</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {/* Honest Confirmation & WhatsApp Handoff Panel */}
            {submission && (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 rounded-2xl border border-[#111E4C]/18 bg-white p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#111E4C]" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-bold text-[#0A0A0A]">
                      {submission.mode === 'webhook'
                        ? `¡Gracias, ${submission.submittedName}! Recibimos tu solicitud.`
                        : `¡Listo, ${submission.submittedName}! Tu mensaje para WhatsApp está preparado.`}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A5060]">
                      {submission.mode === 'webhook'
                        ? 'Tus datos fueron enviados correctamente a nuestro equipo. Si deseas atención inmediata, también puedes abrir WhatsApp con tu información lista.'
                        : 'Para completar tu contacto de forma directa (sin almacenamiento automático en base de datos en esta vista), haz clic abajo para abrir WhatsApp con tus datos prellenados y enviarlos a nuestro asesor oficial.'}
                    </p>
                  </div>
                </div>

                <pre className="mt-4 overflow-x-auto rounded-xl bg-[#F5F5F7] p-4 font-[var(--font-sans)] text-xs leading-relaxed text-[#111E4C] whitespace-pre-wrap">
                  {submission.previewMessage}
                </pre>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={submission.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111E4C] px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#09112D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Abrir WhatsApp para completar el contacto</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F5F5F7]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copied ? 'Mensaje copiado' : 'Copiar mensaje'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
