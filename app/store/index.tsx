import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import authReducer from './slices/authSlice';
import bookingsReducer from './slices/bookingsSlice';
import wishlistReducer from './slices/wishlistSlice';

export const store = configureStore({
    reducer : {
        auth: authReducer,
        bookings: bookingsReducer,
        wishlist: wishlistReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;