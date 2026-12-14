import { FeaturedExperience } from '../data/featuredExperiences';
import { logError, UserFacingError, USER_ERROR_MESSAGES } from '../utils/errorHandling';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  token?: string | null;
  retryOnAuthFailure?: boolean;
};

type ApiEnvelope<T> = {
  data: T;
};

const REQUEST_TIMEOUT_MS = 15000;
const MAX_REQUEST_ATTEMPTS = 4;
const RETRYABLE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE']);
const RETRY_BASE_DELAY_MS = 500;
const NETWORK_ERROR_MESSAGE =
  'We could not connect to the server. Please check your internet connection and try again.';
const TIMEOUT_ERROR_MESSAGE =
  'The request is taking too long. Please check your connection and try again.';
const TEMPORARY_ERROR_MESSAGE =
  'The service is temporarily unavailable. Please try again in a moment.';

type AuthUser = {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  phone?: string | null;
  avatarUrl?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

type AuthPayload = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

type RefreshPayload = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

type AuthSession = {
  token: string | null;
  refreshToken: string | null;
};

type AuthSessionHandlers = {
  getSession: () => AuthSession;
  onRefreshSuccess: (session: RefreshPayload) => void;
  onAuthFailure: () => void;
};

export type GuideApiItem = {
  id: string;
  name: string;
  bio: string;
  city: string;
  languages: string[];
  specialties: string[];
  rating_avg: number;
  reviews_count: number;
  hourly_rate?: number | null;
  is_available: boolean;
  avatar_url?: string | null;
};

export type AgencyApiItem = {
  id: string;
  name: string;
  logoUrl?: string | null;
  logo_url?: string | null;
  description: string;
  websiteUrl?: string | null;
  website_url?: string | null;
  phone?: string | null;
  city: string;
  plans?: Record<string, unknown> | null;
};

export type BookingApiItem = {
  id: string;
  type: 'guide' | 'experience';
  status: 'pending' | 'confirmed' | 'cancelled';
  start_date: string;
  end_date: string;
  guests: number;
  total_price: number;
  guide?: {
    id: string;
    name: string;
    city: string;
  } | null;
  experience?: {
    id: string;
    title: string;
    location: string;
    price_per_night: number;
  } | null;
};

export type AdminStatsApiItem = {
  total_users: number;
  total_bookings: number;
  pending_bookings: number;
  confirmed_bookings: number;
  total_guides: number;
  total_agencies: number;
  total_experiences: number;
  gross_revenue: number;
};

export type AdminUserApiItem = {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  phone?: string | null;
  avatar_url?: string | null;
  created_at: string;
};

export type AdminBookingApiItem = {
  id: string;
  type: 'guide' | 'experience';
  status: 'pending' | 'confirmed' | 'cancelled';
  start_date: string;
  end_date: string;
  guests: number;
  total_price: number;
  created_at: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  guide?: {
    id: string;
    name: string;
    city: string;
  } | null;
  experience?: {
    id: string;
    title: string;
    location: string;
  } | null;
};

const ensureApiBaseUrl = () => {
  if (!API_BASE_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is not configured.');
  }

  return API_BASE_URL;
};

let authSessionHandlers: AuthSessionHandlers | null = null;
let refreshPromise: Promise<RefreshPayload> | null = null;

export const configureAuthSessionHandlers = (handlers: AuthSessionHandlers) => {
  authSessionHandlers = handlers;
};

const fieldHints = {
  firstname: 'Enter a first name with at least 2 characters.',
  lastname: 'Enter a last name with at least 2 characters.',
  email: 'Enter a valid email address.',
  phone: 'Enter a phone number with 6 to 30 characters or leave it blank.',
  avatarUrl: 'Enter a valid avatar URL, including https://, or leave it blank.',
  currentPassword: 'Check your current password.',
  newPassword: 'Use at least 8 characters and at most 72 bytes for your new password.',
  guests: 'Choose between 1 and 100 guests.',
  startDate: 'Check your start date and time.',
  endDate: 'Check your end date and time.',
};

function responseError(path: string, status: number, detail: unknown, fields?: Record<string, unknown>) {
  if (status === 400 && fields) {
    for (const [field, hint] of Object.entries(fieldHints)) {
      if (Array.isArray(fields[field]) && fields[field].length) return new UserFacingError(hint);
    }
    if (fields.password) {
      return new UserFacingError(path.endsWith('/signup')
        ? 'Use at least 8 characters and at most 72 bytes for your password.'
        : 'Check your email and password.');
    }
  }
  if (status === 401 && path.endsWith('/login')) return new UserFacingError('Incorrect email or password.');
  if (status === 409 && path.endsWith('/signup')) return new UserFacingError('This email is already registered. Try signing in.');
  if (status === 401 && detail === 'Current password is incorrect') return new UserFacingError('Your current password is incorrect.');
  if (status === 400 && detail === 'New password must be different from the current password') {
    return new UserFacingError('Choose a different password from your current one.');
  }
  if (status === 409 && path.includes('/bookings')) {
    return new UserFacingError('These dates are unavailable or overlap another booking. Choose different dates.');
  }
  if (status === 400 && detail === 'startDate must be today or later') return new UserFacingError('Choose today or a later check-in date.');
  if (status === 400 && detail === 'Guide bookings must start now or later') return new UserFacingError('Choose a future start time for your guide.');
  if (status === 401) return new UserFacingError(USER_ERROR_MESSAGES.sessionExpired);
  if (status === 403) return new UserFacingError('You do not have permission to do that.');
  if (status === 413) return new UserFacingError('The information is too large to send. Shorten it and try again.');
  return new Error(SIMPLE_REQUEST_ERROR);
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const getRetryDelay = (attempt: number) => RETRY_BASE_DELAY_MS * 2 ** attempt;

const isRetryableStatus = (status: number) =>
  status === 408 || status === 429 || status === 502 || status === 503 || status === 504;

const getRuntimeErrorMessage = (error: unknown) => {
  if (
    (typeof DOMException !== 'undefined' && error instanceof DOMException && error.name === 'AbortError') ||
    (error instanceof Error && error.name === 'AbortError')
  ) {
    return TIMEOUT_ERROR_MESSAGE;
  }

  if (error instanceof TypeError) {
    return NETWORK_ERROR_MESSAGE;
  }

  return TEMPORARY_ERROR_MESSAGE;
};

const SIMPLE_REQUEST_ERROR = 'Something went wrong. Please try again.';

const isRuntimeErrorMessage = (message: string) =>
  message === NETWORK_ERROR_MESSAGE ||
  message === TIMEOUT_ERROR_MESSAGE ||
  message === TEMPORARY_ERROR_MESSAGE;

export class ApiUnavailableError extends UserFacingError {
  constructor(message: string, readonly status?: number) {
    super(message);
  }
}

export const fetchWithRetry = async (url: string, init?: RequestInit) => {
  let lastErrorMessage = TEMPORARY_ERROR_MESSAGE;
  const method = init?.method?.toUpperCase() ?? 'GET';
  // A lost response may hide a committed write, so only retry idempotent methods.
  const maxAttempts = RETRYABLE_METHODS.has(method) ? MAX_REQUEST_ATTEMPTS : 1;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
      });

      if (!isRetryableStatus(response.status)) {
        if (response.status >= 500) throw new ApiUnavailableError(TEMPORARY_ERROR_MESSAGE, response.status);
        return response;
      }

      lastErrorMessage = TEMPORARY_ERROR_MESSAGE;

      if (attempt === maxAttempts - 1) {
        throw new ApiUnavailableError(response.status === 429
          ? 'Too many attempts. Please wait before trying again.'
          : lastErrorMessage, response.status);
      }
    } catch (error) {
      if (error instanceof ApiUnavailableError) throw error;
      lastErrorMessage = controller.signal.aborted ? TIMEOUT_ERROR_MESSAGE : getRuntimeErrorMessage(error);

      if (attempt === maxAttempts - 1) {
        throw new ApiUnavailableError(lastErrorMessage);
      }
    } finally {
      clearTimeout(timeoutId);
    }

    await wait(getRetryDelay(attempt));
  }

  throw new Error(lastErrorMessage);
};

const refreshAccessToken = async () => {
  if (!authSessionHandlers) {
    throw new Error('Authentication is not configured.');
  }

  const session = authSessionHandlers.getSession();

  if (!session.refreshToken) {
    throw new Error('Refresh token is missing.');
  }

  const baseUrl = ensureApiBaseUrl();
  const response = await fetchWithRetry(`${baseUrl}/api/v1/auth/refresh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken: session.refreshToken }),
  });

  if (!response.ok) {
    throw new Error(response.status === 401 ? 'Please log in again.' : SIMPLE_REQUEST_ERROR);
  }

  const payload = (await response.json()) as ApiEnvelope<RefreshPayload> | RefreshPayload;
  return 'data' in (payload as ApiEnvelope<RefreshPayload>)
    ? (payload as ApiEnvelope<RefreshPayload>).data
    : (payload as RefreshPayload);
};

async function request<T>(path: string, options: RequestOptions = {}, retried = false): Promise<T> {
  const baseUrl = ensureApiBaseUrl();
  const response = await fetchWithRetry(`${baseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    ...(options.body ? { body: JSON.stringify(options.body) } : {}),
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const detail = payload?.error?.message;
    const shouldRetry =
      response.status === 401 &&
      detail !== 'Current password is incorrect' &&
      Boolean(options.token) &&
      options.retryOnAuthFailure !== false &&
      !retried &&
      authSessionHandlers;

    if (shouldRetry) {
      const sessionHandlers = authSessionHandlers;

      try {
        refreshPromise ??= refreshAccessToken().finally(() => {
          refreshPromise = null;
        });

        const refreshedSession = await refreshPromise;
        sessionHandlers!.onRefreshSuccess(refreshedSession);

        return request<T>(
          path,
          {
            ...options,
            token: refreshedSession.accessToken,
          },
          true,
        );
      } catch (error) {
        if (error instanceof ApiUnavailableError) throw error;
        logError(error, { area: 'api', action: 'refreshAccessToken', metadata: { path } });

        if (error instanceof Error && isRuntimeErrorMessage(error.message)) {
          throw error;
        }

        sessionHandlers!.onAuthFailure();
        throw new Error('Your session has expired. Please log in again.');
      }
    }

    throw responseError(path, response.status, detail, payload?.error?.details?.fieldErrors);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  try {
    const payload = (await response.json()) as ApiEnvelope<T> | T;
    return 'data' in (payload as ApiEnvelope<T>) ? (payload as ApiEnvelope<T>).data : (payload as T);
  } catch (error) {
    logError(error, { area: 'api', action: 'parseResponse', metadata: { path } });
    throw new Error(SIMPLE_REQUEST_ERROR);
  }
}

export const authApi = {
  login: (email: string, password: string) =>
    request<AuthPayload>('/api/v1/auth/login', {
      method: 'POST',
      body: { email, password },
    }),
  signup: (data: { firstname: string; lastname: string; email: string; password: string }) =>
    request<AuthPayload>('/api/v1/auth/signup', {
      method: 'POST',
      body: data,
    }),
  me: (token: string) =>
    request<AuthUser>('/api/v1/auth/me', {
      token,
    }),
  updateProfile: (
    token: string,
    data: { firstname?: string; lastname?: string; phone?: string | null; avatarUrl?: string | null },
  ) =>
    request<AuthUser>('/api/v1/auth/me', {
      method: 'PATCH',
      token,
      body: data,
    }),
  changePassword: (token: string, data: { currentPassword: string; newPassword: string }) =>
    request('/api/v1/auth/change-password', {
      method: 'POST',
      token,
      body: data,
    }),
  refresh: (refreshToken: string) =>
    request<RefreshPayload>('/api/v1/auth/refresh', {
      method: 'POST',
      body: { refreshToken },
      retryOnAuthFailure: false,
    }),
};

export const experiencesApi = {
  list: (params?: Record<string, string | number | boolean | undefined>) => {
    const query = new URLSearchParams();

    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : '';
    return request<any[]>(`/api/v1/experiences${suffix}`);
  },
};

export const guidesApi = {
  list: (params?: Record<string, string | number | undefined>) => {
    const query = new URLSearchParams();

    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        query.set(key, String(value));
      }
    });

    const suffix = query.toString() ? `?${query.toString()}` : '';
    return request<GuideApiItem[]>(`/api/v1/guides${suffix}`);
  },
  getById: (id: string, lang = 'en') => request<GuideApiItem & { email?: string | null }>(`/api/v1/guides/${id}?lang=${lang}`),
};

export const agenciesApi = {
  list: (lang = 'en') => request<AgencyApiItem[]>(`/api/v1/agencies?lang=${lang}`),
  getById: (id: string, lang = 'en') => request<AgencyApiItem>(`/api/v1/agencies/${id}?lang=${lang}`),
};

export const experienceDetailsApi = {
  getById: (id: string, lang = 'en') => request<any>(`/api/v1/experiences/${id}?lang=${lang}`),
};

export const bookingsApi = {
  list: (token: string, lang = 'en') =>
    request<BookingApiItem[]>(`/api/v1/bookings?lang=${lang}`, { token }),
  create: (
    token: string,
    payload: {
      type: 'experience' | 'guide';
      guideId?: string;
      experienceId?: string;
      startDate: string;
      endDate: string;
      guests: number;
      totalPrice?: number;
    },
  ) =>
    request<BookingApiItem>('/api/v1/bookings', {
      method: 'POST',
      token,
      body: {
        ...payload,
        type: payload.type.toUpperCase(),
      },
    }),
};

export const wishlistApi = {
  list: (token: string, lang = 'en') =>
    request<{ id: string; experience: any }[]>(`/api/v1/wishlist?lang=${encodeURIComponent(lang)}`, { token }),
  add: (token: string, experienceId: string) =>
    request('/api/v1/wishlist', {
      method: 'POST',
      token,
      body: { experienceId },
    }),
  remove: (token: string, experienceId: string) =>
    request(`/api/v1/wishlist/${experienceId}`, {
      method: 'DELETE',
      token,
    }),
};

export const adminApi = {
  stats: (token: string) => request<AdminStatsApiItem>('/api/v1/admin/stats', { token }),
  users: (token: string, limit = 10) => request<AdminUserApiItem[]>(`/api/v1/admin/users?limit=${limit}`, { token }),
  bookings: (token: string, limit = 10, lang = 'en') =>
    request<AdminBookingApiItem[]>(`/api/v1/admin/bookings?limit=${limit}&lang=${lang}`, { token }),
};

export const authSessionApi = {
  logout: (refreshToken: string | null) =>
    request('/api/v1/auth/logout', {
      method: 'POST',
      body: refreshToken ? { refreshToken } : {},
      retryOnAuthFailure: false,
    }),
  logoutAll: (token: string) =>
    request('/api/v1/auth/logout-all', {
      method: 'POST',
      token,
      retryOnAuthFailure: false,
    }),
};

export const toFeaturedExperience = (item: any, index = 0): FeaturedExperience => ({
  id: String(item?.id ?? `fallback-${index}`),
  title: String(item?.title ?? 'Featured Stay'),
  category: String(item?.category ?? 'POPULAR'),
  description: String(item?.description ?? 'Discover Morocco in a different way.'),
  price: Number(item?.price_per_night ?? item?.pricePerNight ?? item?.price ?? 100),
  location: String(item?.location ?? 'Morocco'),
  image: String(item?.image_url ?? item?.imageUrl ?? item?.image ?? 'https://images.unsplash.com/photo-1505691938895-1758d7feb511'),
  color: String(item?.color ?? '#ff7a00'),
});
