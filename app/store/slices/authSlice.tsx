import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const res = await axios.post("http://192.168.1.105:3306/api/client/login", data);
      console.log(res.data);
      return res.data;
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

const authSlice = createSlice({
  name: "auth",
  initialState: {
    error: false,
    errorMessage: null as string | null,
    user: {
      firstname: null,
      lastname: null,
      email: null
    },
    token: null,
    loading: false,
  },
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
