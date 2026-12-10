import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FeaturedExperience } from '../../data/featuredExperiences';
import { toFeaturedExperience, wishlistApi } from '../../services/api';
import { logError, USER_ERROR_MESSAGES } from '../../utils/errorHandling';
import type { RootState } from '../index';
import { changePassword, login, logout, logoutAllSessions, logoutUser, signup } from './authSlice';

type WishlistState = {
  items: FeaturedExperience[];
  activeFetchId: string | null;
};

const initialState: WishlistState = {
  items: [],
  activeFetchId: null,
};

const resetWishlist = (state: WishlistState) => {
  state.items = [];
  state.activeFetchId = null;
};

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as RootState).auth.token;

      if (!token) {
        return [];
      }

      const payload = await wishlistApi.list(token);
      return payload.map((item, index) => toFeaturedExperience(item.experience, index));
    } catch (error) {
      logError(error, { area: 'wishlistSlice', action: 'fetchWishlist' });
      return rejectWithValue(USER_ERROR_MESSAGES.wishlistLoad);
    }
  }
);

export const toggleWishlistAsync = createAsyncThunk(
  'wishlist/toggleWishlistAsync',
  async (item: FeaturedExperience, { getState }) => {
    const token = (getState() as RootState).auth.token;

    if (!token) {
      return item;
    }

    const currentItems = (getState() as RootState).wishlist.items;
    const exists = currentItems.some((wishlistItem: FeaturedExperience) => wishlistItem.id === item.id);

    try {
      if (exists) {
        await wishlistApi.remove(token, item.id);
      } else {
        await wishlistApi.add(token, item.id);
      }
    } catch (error) {
      logError(error, { area: 'wishlistSlice', action: 'toggleWishlistAsync', metadata: { itemId: item.id } });
    }

    return item;
  }
);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action: PayloadAction<FeaturedExperience>) => {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    toggleWishlist: (state, action: PayloadAction<FeaturedExperience>) => {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (exists) {
        state.items = state.items.filter((item) => item.id !== action.payload.id);
      } else {
        state.items.push(action.payload);
      }
    },
    clearWishlist: resetWishlist,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state, action) => {
        state.activeFetchId = action.meta.requestId;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        if (state.activeFetchId === action.meta.requestId) {
          state.activeFetchId = null;
          state.items = action.payload;
        }
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        if (state.activeFetchId === action.meta.requestId) {
          state.activeFetchId = null;
        }
      })
      .addCase(toggleWishlistAsync.fulfilled, (state, action) => {
        const exists = state.items.some((item) => item.id === action.payload.id);
        if (exists) {
          state.items = state.items.filter((item) => item.id !== action.payload.id);
        } else {
          state.items.push(action.payload);
        }
      })
      .addCase(login.fulfilled, resetWishlist)
      .addCase(signup.fulfilled, resetWishlist)
      .addCase(changePassword.fulfilled, resetWishlist)
      .addCase(logoutAllSessions.fulfilled, resetWishlist)
      .addCase(logout, resetWishlist)
      .addCase(logoutUser.fulfilled, resetWishlist)
      .addCase(logoutUser.rejected, resetWishlist);
  },
});

export const { addToWishlist, removeFromWishlist, toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
