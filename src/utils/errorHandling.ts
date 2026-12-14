import { showToast } from './toast';

type ErrorContext = {
  area: string;
  action?: string;
  metadata?: Record<string, unknown>;
};

const formatError = (error: unknown) => {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  return { message: String(error) };
};

export const logError = (error: unknown, context: ErrorContext) => {
  if (!__DEV__) return;
  console.info('[handled-error]', {
    ...context,
    error: formatError(error),
  });
};

// Only messages selected by the app are suitable for display.
export class UserFacingError extends Error {}

export const USER_ERROR_MESSAGES = {
  generic: 'Something went wrong. Please try again.',
  loadFallback: 'We could not load the latest data. Showing available content instead.',
  bookingsLoad: 'We could not load your bookings. Pull to refresh and try again.',
  bookingCreate: 'We could not complete your booking. Please try again.',
  login: 'We could not sign you in. Please check your details and try again.',
  signup: 'We could not create your account. Please try again.',
  profileUpdate: 'We could not update your profile. Please try again.',
  passwordChange: 'We could not change your password. Please try again.',
  sessionsLogout: 'We could not log out all sessions. Please try again.',
  adminLoad: 'We could not load the dashboard. Showing available data instead.',
  wishlistLoad: 'We could not refresh your wishlist. Showing saved items instead.',
  wishlistSave: 'We could not update your wishlist. Please try again.',
  sessionExpired: 'Your session has expired. Please log in again.',
} as const;

export const simpleErrorMessage = (fallback: string = USER_ERROR_MESSAGES.generic, error?: unknown) => {
  if (error instanceof UserFacingError) return error.message;
  if (error instanceof Error && error.message === USER_ERROR_MESSAGES.sessionExpired) {
    return USER_ERROR_MESSAGES.sessionExpired;
  }

  return fallback;
};

export const logAndUseFallback = <T>(error: unknown, context: ErrorContext, fallback: T) => {
  logError(error, context);
  showToast(simpleErrorMessage(USER_ERROR_MESSAGES.loadFallback, error), 'error', true);
  return fallback;
};
