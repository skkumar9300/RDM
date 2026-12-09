import { fail } from './http.ts';

const uuidPattern = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;

export function field(value: unknown, label: string, max: number, required = false) {
  const clean = typeof value === 'string' ? value.trim() : '';

  if (clean.length > max || (required && !clean)) {
    fail(400, `Enter ${label} (up to ${max} characters).`);
  }

  return clean;
}

export function amount(value: unknown, label: string, min: number, max: number, places = 2) {
  const factor = 10 ** places;

  if (
    typeof value !== 'number' ||
    !Number.isFinite(value) ||
    value < min ||
    value > max ||
    Math.abs(value * factor - Math.round(value * factor)) > 0.000001
  ) {
    fail(400, `Enter a valid ${label}.`);
  }

  return value;
}

export function email(value: unknown, required = false) {
  const clean = field(value, 'an email address', 254, required).toLowerCase();

  if (clean && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    fail(400, 'Enter a valid email address.');
  }

  return clean;
}

export function mobileNumber(value: unknown, label = 'mobile number', required = true) {
  const number = field(value, 'a ' + label, 10, required);

  if (number && !/^[6-9]\d{9}$/.test(number)) {
    fail(400, 'Enter a valid 10-digit ' + label + '.');
  }

  return number;
}

export function imageUrl(value: unknown, required = false) {
  const clean = field(value, 'an image URL', 2048, required);

  if (/^\/catalog-images\/[a-z0-9-]+\.jpg$/.test(clean)) {
    return clean;
  }

  if (clean) {
    try {
      const url = new URL(clean);

      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
        throw new Error();
      }
    } catch {
      fail(400, 'Enter an HTTP or HTTPS image URL.');
    }
  }

  return clean;
}

export function positiveId(value: unknown, label: string) {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id < 1 || id > 4294967295) {
    fail(400, `Invalid ${label}.`);
  }

  return id;
}

export function uuid(value: unknown) {
  if (typeof value !== 'string' || !uuidPattern.test(value)) {
    fail(400, 'Invalid record ID.');
  }

  return value.toLowerCase();
}

export function readJson<T>(value: string | T): T {
  return typeof value === 'string' ? JSON.parse(value) : value;
}
