import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLeadFingerprint,
  buildPrefilledWhatsAppMessage,
  buildPrefilledWhatsAppUrl,
  checkDuplicateSubmission,
  isValidWhatsAppPhone,
  validateLeadForm,
  type LeadFormValues,
} from './leadForm';

const VALID_SAMPLE: LeadFormValues = {
  fullName: 'Camila Andrade',
  whatsapp: '+593 962 739 768',
  email: 'camila.andrade@example.com',
  city: 'Riobamba',
  ageRange: '18 – 25 años (Universitarios)',
  goal: 'Obtener una certificación internacional',
  consent: true,
};

test('validateLeadForm rejects empty submission with field-specific errors', () => {
  const result = validateLeadForm({
    fullName: '',
    whatsapp: '',
    email: '',
    city: '',
    ageRange: '',
    goal: '',
    consent: false,
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.whatsapp);
  assert.ok(result.errors.email);
  assert.ok(result.errors.city);
  assert.ok(result.errors.ageRange);
  assert.ok(result.errors.goal);
  assert.ok(result.errors.consent);
});

test('validateLeadForm accepts complete valid lead data', () => {
  const result = validateLeadForm(VALID_SAMPLE);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('isValidWhatsAppPhone handles Ecuador local and E.164 formats', () => {
  assert.equal(isValidWhatsAppPhone('0962739768'), true);
  assert.equal(isValidWhatsAppPhone('+593 96 273 9768'), true);
  assert.equal(isValidWhatsAppPhone('12345'), false);
});

test('checkDuplicateSubmission blocks identical payloads inside cooldown window', () => {
  const fp = buildLeadFingerprint(VALID_SAMPLE);
  const blocked = checkDuplicateSubmission(
    VALID_SAMPLE,
    { lastFingerprint: fp, lastSubmittedAtMs: 10_000 },
    20_000,
    45_000,
  );
  assert.equal(blocked.blocked, true);
  assert.ok(blocked.reason?.includes('35'));

  const allowedAfterCooldown = checkDuplicateSubmission(
    VALID_SAMPLE,
    { lastFingerprint: fp, lastSubmittedAtMs: 10_000 },
    60_000,
    45_000,
  );
  assert.equal(allowedAfterCooldown.blocked, false);
});

test('buildPrefilledWhatsAppUrl encodes all fields targeting official AAE number', () => {
  const message = buildPrefilledWhatsAppMessage(VALID_SAMPLE);
  assert.ok(message.includes('Camila Andrade'));
  assert.ok(message.includes('Riobamba'));
  assert.ok(message.includes('Obtener una certificación internacional'));

  const url = buildPrefilledWhatsAppUrl(VALID_SAMPLE);
  assert.ok(url.startsWith('https://wa.me/593962739768?text='));
  assert.ok(decodeURIComponent(url).includes('camila.andrade@example.com'));
});
