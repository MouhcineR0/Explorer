import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { logout } from './authSlice';

export type BookingStatus = 'Confirmed' | 'Pending' | 'Cancelled';

export type Booking = {
  id: string;
  guideName: string;
  date: string;
  status: BookingStatus;
};

const demoBookings: Booking[] = [
  {
    id: 'bk_1',
    guideName: 'Youssef El Idrissi',
    date: '2026-04-12',
    status: 'Confirmed',
  },
  {
    id: 'bk_2',
    guideName: 'Salma Bennis',
    date: '2026-04-25',
    status: 'Pending',
  },
  {
    id: 'bk_3',
    guideName: 'Hassan Amrani',
    date: '2026-05-03',
    status: 'Cancelled',
  },
];

type BookingsState = {
  items: Booking[];
  loading: boolean;
  errorMessage: string | null;
};

const initialState: BookingsState = {
  items: [],
  loading: false,
  errorMessage: null,
};

// Simulates an API call so UI is already wired for backend integration later.
export const fetchBookings = createAsyncThunk('bookings/fetchBookings', async () => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return demoBookings;
});

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    clearBookings(state) {
      state.items = [];
      state.errorMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
        state.errorMessage = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state) => {
        state.loading = false;
        state.errorMessage = 'Failed to load guide bookings. Pull to refresh and try again.';
      })
      .addCase(logout, (state) => {
        state.items = [];
        state.loading = false;
        state.errorMessage = null;
      });
  },
});

export const { clearBookings } = bookingsSlice.actions;
export default bookingsSlice.reducer;