import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthTokens } from '../../services/tokenStorage';

/**
 * Minimal auth state. Tokens are mirrored to secure storage by the listener
 * in src/app/store.ts; `loggedOut` also clears storage and the API cache.
 */
export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  /** true once the persisted session (if any) has been read at startup. */
  restored: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  restored: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /** Login or token refresh. Persisted to secure storage. */
    credentialsReceived(state, action: PayloadAction<AuthTokens>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken ?? state.refreshToken;
    },
    /** Session read from secure storage at startup (not re-persisted). */
    sessionRestored(state, action: PayloadAction<AuthTokens | null>) {
      state.accessToken = action.payload?.accessToken ?? null;
      state.refreshToken = action.payload?.refreshToken ?? null;
      state.restored = true;
    },
    loggedOut(state) {
      state.accessToken = null;
      state.refreshToken = null;
    },
  },
  selectors: {
    selectAccessToken: state => state.accessToken,
    selectRefreshToken: state => state.refreshToken,
    selectIsAuthenticated: state => state.accessToken !== null,
  },
});

export const { credentialsReceived, sessionRestored, loggedOut } =
  authSlice.actions;
export const { selectAccessToken, selectRefreshToken, selectIsAuthenticated } =
  authSlice.selectors;
export default authSlice;
