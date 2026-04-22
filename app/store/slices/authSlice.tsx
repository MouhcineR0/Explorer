import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi, authSessionApi } from '../../services/api';

type AuthUser = {
  id: string | null;
  firstname: string | null;
  lastname: string | null;
  email: string | null;
  role: string | null;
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
        },
        token: payload.accessToken,
        refreshToken: payload.refreshToken,
      };
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Login failed');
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
        },
        token: payload.accessToken,
        refreshToken: payload.refreshToken,
      };
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Signup failed');
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { getState }) => {
  const refreshToken = (getState() as { auth: AuthState }).auth.refreshToken;

  try {
    await authSessionApi.logout(refreshToken);
  } catch {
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
  },
  token: null,
  refreshToken: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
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

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
