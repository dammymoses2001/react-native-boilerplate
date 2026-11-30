import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { baseApi } from '../services/baseApi';
import { tokenStorage } from '../services/tokenStorage';
import authSlice, {
  credentialsReceived,
  loggedOut,
  sessionRestored,
} from '../features/auth/authSlice';

/**
 * Side effects for auth:
 * - credentialsReceived -> persist tokens to secure storage
 * - loggedOut           -> clear secure storage and reset the RTK Query cache
 */
const authListener = createListenerMiddleware();

authListener.startListening({
  actionCreator: credentialsReceived,
  effect: async (_action, listenerApi) => {
    const { accessToken, refreshToken } = (listenerApi.getState() as RootState)
      .auth;
    if (accessToken) {
      await tokenStorage.save({ accessToken, refreshToken });
    }
  },
});

authListener.startListening({
  actionCreator: loggedOut,
  effect: async (_action, listenerApi) => {
    listenerApi.dispatch(baseApi.util.resetApiState());
    await tokenStorage.clear();
  },
});

/**
 * Central Redux store.
 * Add feature slices via `reducer: { feature: featureReducer, ... }`.
 * RTK Query endpoints are injected into `baseApi`, so no extra middleware is needed.
 */
export const store = configureStore({
  reducer: {
    [authSlice.reducerPath]: authSlice.reducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .prepend(authListener.middleware)
      .concat(baseApi.middleware),
});

// Restore a persisted session (if any) on startup.
tokenStorage
  .load()
  .then(tokens => store.dispatch(sessionRestored(tokens)))
  .catch(() => store.dispatch(sessionRestored(null)));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
