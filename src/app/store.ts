import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '../services/baseApi';

/**
 * Central Redux store.
 * Add feature slices via `reducer: { feature: featureReducer, ... }`
 * and feature API middleware via `getDefaultMiddleware().concat(...)`.
 */
export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
