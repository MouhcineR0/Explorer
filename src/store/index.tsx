import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore, isRejectedWithValue, type Middleware } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { combineReducers } from 'redux';
import { persistReducer, persistStore } from 'redux-persist';
import { configureAuthSessionHandlers } from '../services/api';
import { showToast } from '../utils/toast';
import authReducer, { logout, setSession } from './slices/authSlice';
import bookingsReducer, { fetchBookings } from './slices/bookingsSlice';
import preferencesReducer from './slices/preferencesSlice';
import wishlistReducer, { fetchWishlist } from './slices/wishlistSlice';

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['auth', 'bookings', 'wishlist', 'preferences'],
};

const rootReducer = combineReducers({
    auth: authReducer,
    bookings: bookingsReducer,
    preferences: preferencesReducer,
    wishlist: wishlistReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

// Notify once per failed action, not once per mounted screen or persisted error.
const notifyRejected: Middleware<{}, ReturnType<typeof rootReducer>> = ({ getState }) => next => action => {
    const before = getState();
    const result = next(action);
    if (isRejectedWithValue(action) && typeof action.payload === 'string') {
        const wishlist = fetchWishlist.rejected.match(action);
        const bookings = fetchBookings.rejected.match(action);
        if (wishlist && before.wishlist.activeFetchId !== action.meta.requestId) return result;
        if (bookings && before.bookings.activeFetchId !== action.meta.requestId) return result;
        showToast(action.payload, 'error', wishlist || bookings);
    }
    return result;
};

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    'persist/PERSIST',
                    'persist/REHYDRATE',
                    'persist/REGISTER',
                    'persist/FLUSH',
                    'persist/PAUSE',
                    'persist/PURGE',
                ],
            },
        }).concat(notifyRejected),
});

configureAuthSessionHandlers({
    getSession: () => ({
        token: store.getState().auth.token,
        refreshToken: store.getState().auth.refreshToken,
    }),
    onRefreshSuccess: (session) => {
        store.dispatch(
            setSession({
                user: {
                    id: session.user.id,
                    firstname: session.user.firstname,
                    lastname: session.user.lastname,
                    email: session.user.email,
                    role: session.user.role,
                    phone: session.user.phone ?? null,
                    avatarUrl: session.user.avatarUrl ?? null,
                },
                token: session.accessToken,
                refreshToken: session.refreshToken,
            }),
        );
    },
    onAuthFailure: () => {
        store.dispatch(logout());
    },
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;

// Typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
