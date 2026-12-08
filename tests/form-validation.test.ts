import { describe, expect, it } from 'vitest';
import { isHoneypotTriggered, validateClientForm } from '@/lib/form-validation';

const validPayload = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  message: 'Need a 48-hour mobile layout fix for https://example.com',
};

describe('form validation', () => {
  it('accepts a valid 3-field payload', () => {
    const result = validateClientForm(validPayload);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toEqual(validPayload);
    }
  });

  it('preserves optional selected tier context when present', () => {
    const result = validateClientForm({
      ...validPayload,
      tier: '$199 — 48-Hour Website / AI-App Polish & Fix',
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.tier).toBe('$199 — 48-Hour Website / AI-App Polish & Fix');
    }
  });

  it('rejects missing required fields', () => {
    for (const field of ['name', 'email', 'message'] as const) {
      const result = validateClientForm({ ...validPayload, [field]: '' });
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.fieldErrors[field]).toBeDefined();
      }
    }
  });

  it('rejects invalid email addresses', () => {
    const result = validateClientForm({ ...validPayload, email: 'not-an-email' });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.fieldErrors.email).toContain('valid email');
    }
  });

  it('rejects values exceeding field length limits', () => {
    const result = validateClientForm({ ...validPayload, name: 'a'.repeat(121) });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.fieldErrors.name).toContain('maximum length');
    }
  });
});

describe('honeypot', () => {
  it('flags filled honeypot values', () => {
    expect(isHoneypotTriggered('https://spam.example')).toBe(true);
  });

  it('allows empty honeypot values', () => {
    expect(isHoneypotTriggered('')).toBe(false);
    expect(isHoneypotTriggered(undefined)).toBe(false);
  });

  it('blocks honeypot submissions in client validation', () => {
    const result = validateClientForm({ ...validPayload, website: 'bot' });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.fieldErrors.website).toBeDefined();
    }
  });
});
