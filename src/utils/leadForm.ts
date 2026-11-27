export interface LeadFormValues {
  fullName: string;
  whatsapp: string;
  email: string;
  city: string;
  ageRange: string;
  goal: string;
  consent: boolean;
}

export type LeadFieldErrorMap = Partial<Record<keyof LeadFormValues, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: LeadFieldErrorMap;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(rawPhone: string): string {
  return rawPhone.replace(/[^\d+]/g, '');
}

export function isValidWhatsAppPhone(rawPhone: string): boolean {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  return digitsOnly.length >= 9 && digitsOnly.length <= 15;
}

export function validateLeadForm(values: LeadFormValues): ValidationResult {
  const errors: LeadFieldErrorMap = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 3) {
    errors.fullName = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }

  if (!isValidWhatsAppPhone(values.whatsapp)) {
    errors.whatsapp = 'Ingresa un número de WhatsApp válido (9 a 15 dígitos).';
  }

  const trimmedEmail = values.email.trim();
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  if (values.city.trim().length < 2) {
    errors.city = 'Indícanos tu ciudad (por ejemplo: Riobamba, Ambato o Pelileo).';
  }

  if (!values.ageRange.trim()) {
    errors.ageRange = 'Selecciona una edad o rango de edad.';
  }

  if (!values.goal.trim()) {
    errors.goal = 'Elige el objetivo principal que te gustaría lograr.';
  }

  if (!values.consent) {
    errors.consent = 'Necesitamos tu autorización para contactarte y tratar tus datos según nuestra política.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildLeadFingerprint(values: LeadFormValues): string {
  return [
    values.fullName.trim().toLowerCase(),
    values.whatsapp.replace(/\D/g, ''),
    values.email.trim().toLowerCase(),
    values.city.trim().toLowerCase(),
    values.ageRange.trim(),
    values.goal.trim(),
  ].join('|');
}

export interface DuplicateGuardState {
  lastFingerprint: string | null;
  lastSubmittedAtMs: number;
}

export function checkDuplicateSubmission(
  values: LeadFormValues,
  guard: DuplicateGuardState,
  nowMs: number,
  cooldownMs = 45_000,
): { blocked: boolean; reason?: string } {
  const fingerprint = buildLeadFingerprint(values);
  if (guard.lastFingerprint && guard.lastFingerprint === fingerprint && nowMs - guard.lastSubmittedAtMs < cooldownMs) {
    const remainingSec = Math.max(1, Math.ceil((cooldownMs - (nowMs - guard.lastSubmittedAtMs)) / 1000));
    return {
      blocked: true,
      reason: `Ya preparamos esta solicitud hace un momento. Puedes abrir WhatsApp arriba o intentar nuevamente en ${remainingSec} segundos.`,
    };
  }
  return { blocked: false };
}

export function buildPrefilledWhatsAppMessage(values: LeadFormValues): string {
  return [
    'Hola, quiero conocer mi experiencia en All American English.',
    `Nombre: ${values.fullName.trim()}`,
    `WhatsApp: ${values.whatsapp.trim()}`,
    `Correo: ${values.email.trim()}`,
    `Ciudad: ${values.city.trim()}`,
    `Edad / Rango: ${values.ageRange.trim()}`,
    `Objetivo: ${values.goal.trim()}`,
  ].join('\n');
}

export function buildPrefilledWhatsAppUrl(values: LeadFormValues, destinationNumber = '593962739768'): string {
  const message = buildPrefilledWhatsAppMessage(values);
  return `https://wa.me/${destinationNumber}?text=${encodeURIComponent(message)}`;
}
