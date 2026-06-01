import { API_URL } from '../config/api';

const REQUEST_TIMEOUT_MS = 15000;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
};

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        (data && (data.message as string | string[])) ||
        `Request failed (${response.status})`;

      const text = Array.isArray(message) ? message.join(', ') : message;
      throw new ApiError(text, response.status);
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError(
        `Cannot reach server at ${API_URL}. Is the backend running?`,
        0,
      );
    }

    if (error instanceof TypeError) {
      throw new ApiError(
        `Network error (${API_URL}). Check backend, Wi‑Fi, and firewall.`,
        0,
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
