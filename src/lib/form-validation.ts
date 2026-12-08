export type FormFieldLimits = {
  name: number;
  email: number;
  message: number;
  tier: number;
  website: number;
};

export const fieldLimits: FormFieldLimits = {
  name: 120,
  email: 254,
  message: 4000,
  tier: 120,
  website: 0,
};

export type ClientFormPayload = {
  name: string;
  email: string;
  message: string;
  tier?: string;
  website?: string;
};

export type ClientValidationResult =
  | { ok: true; data: ClientFormPayload }
  | { ok: false; errors: string[]; fieldErrors: Record<string, string> };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldLabels: Record<string, string> = {
  name: 'Name',
  email: 'Email',
  message: 'What do you need help with?',
  tier: 'Selected package',
};

function withinLimit(value: string, max: number): boolean {
  return Array.from(value).length <= max;
}

export function validateClientForm(input: Partial<ClientFormPayload>): ClientValidationResult {
  const errors: string[] = [];
  const fieldErrors: Record<string, string> = {};

  const addFieldError = (field: string, message: string) => {
    fieldErrors[field] = message;
    errors.push(`${fieldLabels[field] ?? field}: ${message}`);
  };

  if (isHoneypotTriggered(input.website)) {
    addFieldError('website', 'Invalid submission.');
  }

  const requiredFields: Array<'name' | 'email' | 'message'> = [
    'name',
    'email',
    'message',
  ];

  for (const field of requiredFields) {
    const value = input[field];
    if (typeof value !== 'string' || value.trim() === '') {
      addFieldError(field, 'This field is required.');
    }
  }

  if (typeof input.email === 'string' && !fieldErrors.email) {
    const email = input.email.trim();
    if (!emailPattern.test(email) || !withinLimit(email, fieldLimits.email)) {
      addFieldError('email', 'Enter a valid email address.');
    }
  }

  for (const [field, max] of Object.entries(fieldLimits) as Array<[keyof FormFieldLimits, number]>) {
    const value = input[field as keyof ClientFormPayload];
    if (typeof value === 'string' && max > 0 && !withinLimit(value, max) && !fieldErrors[field]) {
      addFieldError(field, 'This field exceeds the maximum length.');
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors, fieldErrors };
  }

  const data: ClientFormPayload = {
    name: input.name!.trim(),
    email: input.email!.trim(),
    message: input.message!.trim(),
  };

  const tier = input.tier?.trim();
  if (tier) {
    data.tier = tier;
  }

  return { ok: true, data };
}

export function isHoneypotTriggered(website?: string): boolean {
  return typeof website === 'string' && website.trim() !== '';
}
