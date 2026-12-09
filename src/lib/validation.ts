/**
 * Quote-form validation rules.
 *
 * Deliberately framework-free and dependency-free so the same module can run
 * in the browser island and in any server-side handler the owner may add later
 * (Netlify function, Astro endpoint, Cloudflare Worker). One definition of
 * "valid", used everywhere.
 *
 * Client-side validation is a convenience, never a security control. Whatever
 * endpoint receives this data must validate again — see README.md.
 */

export interface QuoteFormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  /** Honeypot. Must stay empty — bots fill it in, humans never see it. */
  website: string;
  /** Milliseconds the form was on screen before submission. */
  elapsedMs: number;
}

export type FieldName = keyof Omit<QuoteFormValues, 'website' | 'elapsedMs'>;

export type FieldErrors = Partial<Record<FieldName, string>>;

export interface ValidationResult {
  ok: boolean;
  errors: FieldErrors;
  /** True when the submission looks automated. Fail silently on these. */
  spam: boolean;
}

/** Minimum time a genuine person needs to fill the form in. */
export const MIN_FILL_MS = 2500;

export const LIMITS = {
  name: { min: 2, max: 80 },
  company: { min: 2, max: 120 },
  phone: { min: 7, max: 20 },
  email: { max: 160 },
  message: { min: 10, max: 2000 },
} as const;

/**
 * Accepts the shapes people actually type in India: 10-digit mobile numbers,
 * with or without +91, spaces, hyphens or brackets. Rejects anything that is
 * not plausibly a phone number.
 */
export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 15) return false;
  return /^[\d\s()+-]+$/.test(value.trim());
}

/**
 * Pragmatic email check. Deliberately not RFC 5322 — an over-strict pattern
 * rejects valid addresses, and the only real proof is a delivered message.
 */
export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed.length > LIMITS.email.max) return false;
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(trimmed);
}

export function validateField(
  field: FieldName,
  value: string,
  allowedServices: readonly string[],
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case 'name':
      if (trimmed.length === 0) return 'Please enter your name.';
      if (trimmed.length < LIMITS.name.min) return 'Please enter your full name.';
      if (trimmed.length > LIMITS.name.max) return 'That name is too long.';
      return undefined;

    case 'company':
      if (trimmed.length === 0) return 'Please enter your company or plant name.';
      if (trimmed.length > LIMITS.company.max) return 'That company name is too long.';
      return undefined;

    case 'phone':
      if (trimmed.length === 0) return 'Please enter a phone number we can reach you on.';
      if (!isValidPhone(trimmed))
        return 'Please enter a valid phone number, for example 98252 18564.';
      return undefined;

    case 'email':
      // Optional: a phone number alone is enough to quote against.
      if (trimmed.length === 0) return undefined;
      if (!isValidEmail(trimmed)) return 'Please check this email address.';
      return undefined;

    case 'service':
      if (trimmed.length === 0) return 'Please choose the service you need.';
      if (!allowedServices.includes(trimmed)) return 'Please choose a service from the list.';
      return undefined;

    case 'message':
      if (trimmed.length === 0) return 'Please tell us briefly what you need.';
      if (trimmed.length < LIMITS.message.min) return 'Please add a little more detail.';
      if (trimmed.length > LIMITS.message.max) return 'Please shorten this to 2000 characters.';
      return undefined;

    default:
      return undefined;
  }
}

export function validateQuoteForm(
  values: QuoteFormValues,
  allowedServices: readonly string[],
): ValidationResult {
  // Honeypot filled, or submitted impossibly fast: treat as a bot.
  const spam = values.website.trim().length > 0 || values.elapsedMs < MIN_FILL_MS;

  const fields: FieldName[] = ['name', 'company', 'phone', 'email', 'service', 'message'];
  const errors: FieldErrors = {};
  for (const field of fields) {
    const error = validateField(field, values[field], allowedServices);
    if (error) errors[field] = error;
  }

  return { ok: Object.keys(errors).length === 0, errors, spam };
}
