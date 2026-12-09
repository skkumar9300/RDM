export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export function newCheckoutId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;

  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  const parts = [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ];

  return parts.join('-');
}

export async function api<T>(path: string, method = 'GET', data?: unknown): Promise<T> {
  const headers = method === 'GET' ? undefined : { 'Content-Type': 'application/json' };

  const response = await fetch('/api' + path, {
    method,
    headers,
    body: data === undefined ? undefined : JSON.stringify(data),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(body?.error || 'The request failed. Please try again.', response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
