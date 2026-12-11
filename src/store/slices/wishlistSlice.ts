import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { REHYDRATE } from 'redux-persist';
import { languageToCode } from '../../i18n';
import { FeaturedExperience } from '../../data/featuredExperiences';
import { ApiUnavailableError, toFeaturedExperience, wishlistApi } from '../../services/api';
import { logError, USER_ERROR_MESSAGES } from '../../utils/errorHandling';
import type { RootState } from '../index';
import { changePassword, login, logout, logoutAllSessions, logoutUser, signup } from './authSlice';

type WishlistState = {
  items: FeaturedExperience[];
  activeFetchId: string | null;
  pendingItemIds: string[];
  ownerId: string | null;
  errorMessage: string | null;
};

const initialState: WishlistState = {
  items: [],
  activeFetchId: null,
  pendingItemIds: [],
  ownerId: null,
  errorMessage: null,
};

const resetWishlist = (state: WishlistState, ownerId: string | null = null) => {
  state.items = [];
  state.activeFetchId = null;
  state.pendingItemIds = [];
  state.ownerId = ownerId;
  state.errorMessage = null;
};

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (_, { getState, rejectWithValue }) => {
    const { auth: { token, user }, preferences } = getState() as RootState;

    try {
      if (!token) {
        return { items: [], userId: null };
      }

      const payload = await wishlistApi.list(token, languageToCode(preferences.language));
      return {
        items: payload.map((item, index) => toFeaturedExperience(item.experience, index)),
        userId: user.id,
      };
    } catch (error) {
      if (error instanceof ApiUnavailableError) {
        console.info('[wishlist] Refresh unavailable', error.status ?? error.message);
        return rejectWithValue(USER_ERROR_MESSAGES.wishlistLoad);
      }
      logError(error, { area: 'wishlistSlice', action: 'fetchWishlist' });
      return rejectWithValue(USER_ERROR_MESSAGES.wishlistLoad);
    }
  }
);

export const toggleWishlistAsync = createAsyncThunk(
  'wishlist/toggleWishlistAsync',
  async (item: FeaturedExperience, { getState, rejectWithValue }) => {
    const { token, user } = (getState() as RootState).auth;
    const currentItems = (getState() as RootState).wishlist.items;
    const wasSaved = currentItems.some((wishlistItem: FeaturedExperience) => wishlistItem.id === item.id);

    try {
      if (token) {
        if (wasSaved) {
          await wishlistApi.remove(token, item.id);
        } else {
          await wishlistApi.add(token, item.id);
        }
      }

      return { item, userId: user.id, wasSaved };
    } catch (error) {
      logError(error, { area: 'wishlistSlice', action: 'toggleWishlistAsync', metadata: { itemId: item.id } });
      return rejectWithValue(USER_ERROR_MESSAGES.wishlistSave);
    }
  },
  {
    condition: (item, { getState }) =>
      !(getState() as RootState).wishlist.pendingItemIds.includes(item.id),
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
    clearWishlist: (state) => {
      resetWishlist(state, state.ownerId);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(REHYDRATE, (state) => {
        state.activeFetchId = null;
        state.pendingItemIds = [];
      })
      .addCase(fetchWishlist.pending, (state, action) => {
        state.activeFetchId = action.meta.requestId;
        state.errorMessage = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        if (state.activeFetchId === action.meta.requestId) {
          state.activeFetchId = null;
          state.items = action.payload.items;
          state.ownerId = action.payload.userId;
        }
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        if (state.activeFetchId === action.meta.requestId) {
          state.activeFetchId = null;
          state.errorMessage = (action.payload as string) || USER_ERROR_MESSAGES.wishlistLoad;
        }
      })
      .addCase(toggleWishlistAsync.pending, (state, action) => {
        state.pendingItemIds.push(action.meta.arg.id);
        state.errorMessage = null;
      })
      .addCase(toggleWishlistAsync.fulfilled, (state, action) => {
        const { item, userId, wasSaved } = action.payload;
        state.pendingItemIds = state.pendingItemIds.filter((id) => id !== item.id);

        if (state.ownerId !== userId) {
          return;
        }

        if (wasSaved) {
          state.items = state.items.filter((wishlistItem) => wishlistItem.id !== item.id);
        } else if (!state.items.some((wishlistItem) => wishlistItem.id === item.id)) {
          state.items.push(item);
        }
      })
      .addCase(toggleWishlistAsync.rejected, (state, action) => {
        if (action.meta.condition) {
          return;
        }

        state.pendingItemIds = state.pendingItemIds.filter((id) => id !== action.meta.arg.id);
        state.errorMessage = (action.payload as string) || USER_ERROR_MESSAGES.wishlistSave;
      })
      .addCase(login.fulfilled, (state, action) => {
        resetWishlist(state, action.payload.user.id);
      })
      .addCase(signup.fulfilled, (state, action) => {
        resetWishlist(state, action.payload.user.id);
      })
      .addCase(changePassword.fulfilled, (state) => resetWishlist(state))
      .addCase(logoutAllSessions.fulfilled, (state) => resetWishlist(state))
      .addCase(logout, (state) => resetWishlist(state))
      .addCase(logoutUser.fulfilled, (state) => resetWishlist(state))
      .addCase(logoutUser.rejected, (state) => resetWishlist(state));
  },
});

export const { addToWishlist, removeFromWishlist, toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
