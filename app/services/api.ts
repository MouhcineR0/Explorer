import { FeaturedExperience } from '../data/featuredExperiences';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  token?: string | null;
};

type ApiEnvelope<T> = {
  data: T;
};

type AuthUser = {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  phone?: string | null;
  avatarUrl?: string | null;
};

type AuthPayload = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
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

const ensureApiBaseUrl = () => {
  if (!API_BASE_URL) {
    throw new Error('EXPO_PUBLIC_API_URL is not configured.');
  }

  return API_BASE_URL;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const baseUrl = ensureApiBaseUrl();
  const response = await fetch(`${baseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    ...(options.body ? { body: JSON.stringify(options.body) } : {}),
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;

    try {
      const payload = await response.json();
      message = payload?.error?.message ?? message;
    } catch {
      // Keep fallback message.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const payload = (await response.json()) as ApiEnvelope<T> | T;
  return 'data' in (payload as ApiEnvelope<T>) ? (payload as ApiEnvelope<T>).data : (payload as T);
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
  getById: (id: string) => request<GuideApiItem & { email?: string | null }>(`/api/v1/guides/${id}`),
};

export const agenciesApi = {
  list: () => request<AgencyApiItem[]>('/api/v1/agencies'),
  getById: (id: string) => request<AgencyApiItem>(`/api/v1/agencies/${id}`),
};

export const experienceDetailsApi = {
  getById: (id: string) => request<any>(`/api/v1/experiences/${id}`),
};

export const bookingsApi = {
  list: (token: string) =>
    request<BookingApiItem[]>('/api/v1/bookings', { token }),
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
  list: (token: string) =>
    request<{ id: string; experience: any }[]>('/api/v1/wishlist', { token }),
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

export const authSessionApi = {
  logout: (refreshToken: string | null) =>
    request('/api/v1/auth/logout', {
      method: 'POST',
      body: refreshToken ? { refreshToken } : {},
    }),
};

export const toFeaturedExperience = (item: any, index = 0): FeaturedExperience => ({
  id: String(item?.id ?? `fallback-${index}`),
  title: String(item?.title ?? 'Featured Stay'),
  category: String(item?.category ?? 'POPULAR'),
  description: String(item?.description ?? 'Discover Morocco in a different way.'),
  price: Number(item?.price_per_night ?? item?.price ?? 100),
  location: String(item?.location ?? 'Morocco'),
  image: String(item?.image_url ?? item?.image ?? 'https://images.unsplash.com/photo-1505691938895-1758d7feb511'),
  color: String(item?.color ?? '#ff7a00'),
});
