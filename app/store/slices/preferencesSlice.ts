import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AppLanguage = 'English' | 'Français' | 'Español' | 'العربية';
export type AppTheme = 'system' | 'light' | 'dark';

type PreferencesState = {
  language: AppLanguage;
  theme: AppTheme;
};

const initialState: PreferencesState = {
  language: 'English',
  theme: 'system',
};

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<AppLanguage>) => {
      state.language = action.payload;
    },
    setTheme: (state, action: PayloadAction<AppTheme>) => {
      state.theme = action.payload;
    },
  },
});

export const { setLanguage, setTheme } = preferencesSlice.actions;
export default preferencesSlice.reducer;
