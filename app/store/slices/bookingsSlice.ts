import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { languageToCode } from '../../i18n';
import { bookingsApi } from '../../services/api';
import { logError, simpleErrorMessage, USER_ERROR_MESSAGES } from '../../utils/errorHandling';
import type { RootState } from '../index';
import { changePassword, login, logout, logoutAllSessions, logoutUser, signup } from './authSlice';

export type BookingStatus = 'Confirmed' | 'Pending' | 'Cancelled';
export type BookingType = 'guide' | 'experience';

export type Booking = {
  id: string;
  type: BookingType;
  guideName?: string;
  experienceId?: string;
  experienceTitle?: string;
  guideId?: string;
  location?: string;
  date?: string;
  startDate?: string;
  endDate?: string;
  guests?: number;
  totalPrice?: number;
  status: BookingStatus;
};

type BookingsState = {
  items: Booking[];
  loading: boolean;
  errorMessage: string | null;
  activeFetchId: string | null;
};

const initialState: BookingsState = {
  items: [],
  loading: false,
  errorMessage: null,
  activeFetchId: null,
};

const resetBookings = (state: BookingsState) => {
  state.items = [];
  state.loading = false;
  state.errorMessage = null;
  state.activeFetchId = null;
};

const mapStatus = (status: string): BookingStatus => {
  switch (status) {
    case 'confirmed':
      return 'Confirmed';
    case 'cancelled':
      return 'Cancelled';
    default:
      return 'Pending';
  }
};

const mapBooking = (item: any): Booking => ({
  id: item.id,
  type: item.type,
  guideName: item.guide?.name,
  guideId: item.guide?.id,
  experienceId: item.experience?.id,
  experienceTitle: item.experience?.title,
  location: item.experience?.location ?? item.guide?.city,
  date: item.type === 'guide' ? String(item.start_date).slice(0, 10) : undefined,
  startDate: String(item.start_date).slice(0, 10),
  endDate: String(item.end_date).slice(0, 10),
  guests: item.guests,
  totalPrice: item.total_price,
  status: mapStatus(item.status),
});

export const fetchBookings = createAsyncThunk(
  'bookings/fetchBookings',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).auth.token;

      if (!token) {
        return rejectWithValue('Please log in to view your bookings.');
      }

      const language = (getState() as RootState).preferences.language;
      const payload = await bookingsApi.list(token, languageToCode(language));
      return payload.map(mapBooking);
    } catch (error) {
      logError(error, { area: 'bookingsSlice', action: 'fetchBookings' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.bookingsLoad, error));
    }
  }
);

export const createExperienceBooking = createAsyncThunk(
  'bookings/createExperienceBooking',
  async (
    data: {
      experienceId: string;
      experienceTitle: string;
      location: string;
      startDate: string;
      endDate: string;
      guests: number;
      totalPrice: number;
    },
    { getState, rejectWithValue },
  ) => {
    try {
      const token = (getState() as RootState).auth.token;

      if (!token) {
        return rejectWithValue('Please log in before booking.');
      }

      const payload = await bookingsApi.create(token, {
        type: 'experience',
        experienceId: data.experienceId,
        startDate: data.startDate,
        endDate: data.endDate,
        guests: data.guests,
        totalPrice: data.totalPrice,
      });
      return mapBooking(payload);
    } catch (error) {
      logError(error, { area: 'bookingsSlice', action: 'createExperienceBooking' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.bookingCreate, error));
    }
  }
);

export const createGuideBooking = createAsyncThunk(
  'bookings/createGuideBooking',
  async (
    data: {
      guideId: string;
      startDate: string;
      endDate: string;
      guests: number;
    },
    { getState, rejectWithValue },
  ) => {
    try {
      const token = (getState() as RootState).auth.token;

      if (!token) {
        return rejectWithValue('Please log in before booking.');
      }

      const payload = await bookingsApi.create(token, {
        type: 'guide',
        guideId: data.guideId,
        startDate: data.startDate,
        endDate: data.endDate,
        guests: data.guests,
      });
      return mapBooking(payload);
    } catch (error) {
      logError(error, { area: 'bookingsSlice', action: 'createGuideBooking' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.bookingCreate, error));
    }
  }
);

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    clearBookings: resetBookings,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state, action) => {
        state.activeFetchId = action.meta.requestId;
        state.loading = true;
        state.errorMessage = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        if (state.activeFetchId !== action.meta.requestId) {
          return;
        }

        state.activeFetchId = null;
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        if (state.activeFetchId !== action.meta.requestId) {
          return;
        }

        state.activeFetchId = null;
        state.loading = false;
        state.errorMessage = (action.payload as string) || 'Failed to load bookings. Pull to refresh and try again.';
      })
      .addCase(createExperienceBooking.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
        state.errorMessage = null;
      })
      .addCase(createExperienceBooking.rejected, (state, action) => {
        state.errorMessage = (action.payload as string) || 'Booking failed.';
      })
      .addCase(createGuideBooking.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
        state.errorMessage = null;
      })
      .addCase(createGuideBooking.rejected, (state, action) => {
        state.errorMessage = (action.payload as string) || 'Booking failed.';
      })
      .addCase(login.fulfilled, resetBookings)
      .addCase(signup.fulfilled, resetBookings)
      .addCase(changePassword.fulfilled, resetBookings)
      .addCase(logoutAllSessions.fulfilled, resetBookings)
      .addCase(logout, resetBookings)
      .addCase(logoutUser.fulfilled, resetBookings)
      .addCase(logoutUser.rejected, resetBookings);
  },
});

export const { clearBookings } = bookingsSlice.actions;
export default bookingsSlice.reducer;
