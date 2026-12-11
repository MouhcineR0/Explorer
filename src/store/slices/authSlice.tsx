import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi, authSessionApi } from '../../services/api';
import { logError, simpleErrorMessage, USER_ERROR_MESSAGES } from '../../utils/errorHandling';

type AuthUser = {
  id: string | null;
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  role: string | null;
  phone: string | null;
  avatarUrl: string | null;
};

type AuthState = {
  error: boolean;
  errorMessage: string | null;
  user: AuthUser;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
};

export const login = createAsyncThunk(
  'auth/login',
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const payload = await authApi.login(data.email, data.password);

      return {
        user: {
          id: payload.user.id,
          firstname: payload.user.firstname,
          lastname: payload.user.lastname,
          email: payload.user.email,
          role: payload.user.role,
          phone: payload.user.phone ?? null,
          avatarUrl: payload.user.avatarUrl ?? null,
        },
        token: payload.accessToken,
        refreshToken: payload.refreshToken,
      };
    } catch (error) {
      logError(error, { area: 'authSlice', action: 'login' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.login, error));
    }
  }
);

export const signup = createAsyncThunk(
  'auth/signup',
  async (
    data: { firstname: string; lastname: string; email: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      const payload = await authApi.signup(data);

      return {
        user: {
          id: payload.user.id,
          firstname: payload.user.firstname,
          lastname: payload.user.lastname,
          email: payload.user.email,
          role: payload.user.role,
          phone: payload.user.phone ?? null,
          avatarUrl: payload.user.avatarUrl ?? null,
        },
        token: payload.accessToken,
        refreshToken: payload.refreshToken,
      };
    } catch (error) {
      logError(error, { area: 'authSlice', action: 'signup' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.signup, error));
    }
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (
    data: { firstname?: string; lastname?: string; phone?: string | null; avatarUrl?: string | null },
    { getState, rejectWithValue },
  ) => {
    try {
      const token = (getState() as { auth: AuthState }).auth.token;

      if (!token) {
        return rejectWithValue('Please log in to update your profile.');
      }

      return await authApi.updateProfile(token, data);
    } catch (error) {
      logError(error, { area: 'authSlice', action: 'updateProfile' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.profileUpdate, error));
    }
  },
);

export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async (data: { currentPassword: string; newPassword: string }, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as { auth: AuthState }).auth.token;

      if (!token) {
        return rejectWithValue('Please log in to change your password.');
      }

      await authApi.changePassword(token, data);
      return true;
    } catch (error) {
      logError(error, { area: 'authSlice', action: 'changePassword' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.passwordChange, error));
    }
  },
);

export const logoutAllSessions = createAsyncThunk(
  'auth/logoutAllSessions',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = (getState() as { auth: AuthState }).auth.token;

      if (!token) {
        return rejectWithValue('Please log in to manage your sessions.');
      }

      await authSessionApi.logoutAll(token);
      return true;
    } catch (error) {
      logError(error, { area: 'authSlice', action: 'logoutAllSessions' });
      return rejectWithValue(simpleErrorMessage(USER_ERROR_MESSAGES.sessionsLogout, error));
    }
  },
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { getState }) => {
  const refreshToken = (getState() as { auth: AuthState }).auth.refreshToken;

  try {
    await authSessionApi.logout(refreshToken);
  } catch (error) {
    logError(error, { area: 'authSlice', action: 'logoutUser' });
    // Clear local auth state even if the server session is already invalid.
  }
});

const initialState: AuthState = {
  error: false,
  errorMessage: null,
  user: {
    id: null,
    firstname: null,
    lastname: null,
    email: null,
    role: null,
    phone: null,
    avatarUrl: null,
  },
  token: null,
  refreshToken: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (state, action: { payload: { user: AuthUser; token: string; refreshToken: string } }) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.error = false;
      state.errorMessage = null;
      state.loading = false;
    },
    logout: (state) => {
      state.user = initialState.user;
      state.token = null;
      state.refreshToken = null;
      state.error = false;
      state.errorMessage = null;
      state.loading = false;
    },
    clearError: (state) => {
      state.error = false;
      state.errorMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as string) || 'Login failed';
      })
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.refreshToken = action.payload.refreshToken;
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as string) || 'Signup failed';
      })
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = {
          id: action.payload.id,
          firstname: action.payload.firstname,
          lastname: action.payload.lastname,
          email: action.payload.email,
          role: action.payload.role,
          phone: action.payload.phone ?? null,
          avatarUrl: action.payload.avatarUrl ?? null,
        };
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as string) || 'Profile update failed';
      })
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = null;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.user = initialState.user;
        state.token = null;
        state.refreshToken = null;
        state.error = false;
        state.errorMessage = null;
        state.loading = false;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as string) || 'Password change failed';
      })
      .addCase(logoutAllSessions.pending, (state) => {
        state.loading = true;
        state.error = false;
        state.errorMessage = null;
      })
      .addCase(logoutAllSessions.fulfilled, (state) => {
        state.user = initialState.user;
        state.token = null;
        state.refreshToken = null;
        state.error = false;
        state.errorMessage = null;
        state.loading = false;
      })
      .addCase(logoutAllSessions.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = (action.payload as string) || 'Failed to log out all sessions';
      })
      .addCase(logoutUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = initialState.user;
        state.token = null;
        state.refreshToken = null;
        state.error = false;
        state.errorMessage = null;
        state.loading = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = initialState.user;
        state.token = null;
        state.refreshToken = null;
        state.error = false;
        state.errorMessage = null;
        state.loading = false;
      });
  },
});

export const { setSession, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
