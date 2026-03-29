import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const USE_MOCK_AUTH = true;

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      if (USE_MOCK_AUTH) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        return {
          user: {
            firstname: "Rachid",
            lastname: "Explorer",
            email: data.email,
          },
          token: "mock-token",
        };
      }

      return rejectWithValue("Backend not configured");
    } catch (err: any) {
      if (err.response) {
        return rejectWithValue('Invalid credentials');
    } else if (err.request) {
          // Network error - no response received
            return rejectWithValue('Network error. Please check your connection.');
        } else {
            return rejectWithValue('Something went wrong. Please try again.');
      }
    }
  }
);

type AuthState = {
  error: boolean;
  errorMessage: string | null;
  user: {
    firstname: string | null;
    lastname: string | null;
    email: string | null;
  };
  token: string | null;
  loading: boolean;
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    error: false,
    errorMessage: null,
    user: {
      firstname: null,
      lastname: null,
      email: null
    },
    token: null,
    loading: false,
  } as AuthState,
  reducers: {
    logout: state => {
      state.user.email = null;
      state.user.firstname = null;
      state.user.lastname = null;
      state.token = null;
      state.error = false;
      state.errorMessage = null;
    },
    clearError: state => {
      state.error = false;
      state.errorMessage = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.loading = true;
        state.error = false;
        state.errorMessage = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = false;
        state.errorMessage = null;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.errorMessage = action.payload as string || 'Login failed';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
