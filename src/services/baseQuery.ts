import {
  fetchBaseQuery,
  retry,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { Mutex } from 'async-mutex';
import { config } from '../config';
import { credentialsReceived, loggedOut } from '../features/auth/authSlice';
import type { RootState } from '../app/store';
import { refreshTokens } from './authRefresh';
import { tokenStorage } from './tokenStorage';

/**
 * Base query stack (outermost first):
 *   baseQueryWithReauth -> retrying (idempotent requests only) -> rawBaseQuery
 */

const rawBaseQuery = fetchBaseQuery({
  baseUrl: config.apiBaseUrl,
  timeout: config.apiTimeoutMs,
  prepareHeaders: async (headers, { getState }) => {
    headers.set('Accept', 'application/json');
    // Redux is the fast path; fall back to secure storage before the session
    // has been restored into the store at startup.
    const token =
      (getState() as RootState).auth.accessToken ??
      (await tokenStorage.load())?.accessToken;
    if (token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const IDEMPOTENT_METHODS = new Set(['GET', 'HEAD', 'OPTIONS', 'PUT', 'DELETE']);

const methodOf = (args: string | FetchArgs) =>
  (typeof args === 'string' ? 'GET' : (args.method ?? 'GET')).toUpperCase();

/** Network failures, timeouts, 408, 429 and 5xx are worth retrying. */
const isRetryable = (error: FetchBaseQueryError) => {
  if (error.status === 'FETCH_ERROR' || error.status === 'TIMEOUT_ERROR') {
    return true;
  }
  return (
    typeof error.status === 'number' &&
    (error.status === 408 || error.status === 429 || error.status >= 500)
  );
};

const retrying = retry(
  async (args: string | FetchArgs, api, extraOptions) => {
    const result = await rawBaseQuery(args, api, extraOptions);
    if (
      result.error &&
      (!IDEMPOTENT_METHODS.has(methodOf(args)) || !isRetryable(result.error))
    ) {
      retry.fail(result.error, result.meta);
    }
    return result;
  },
  { maxRetries: 2 },
);

const mutex = new Mutex();

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // If a refresh is in flight, wait for it before sending the request.
  await mutex.waitForUnlock();
  let result = await retrying(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  const hadToken = (api.getState() as RootState).auth.accessToken !== null;
  if (!hadToken) {
    // Unauthenticated request to a protected endpoint: nothing to refresh.
    return result;
  }

  if (!mutex.isLocked()) {
    const release = await mutex.acquire();
    try {
      const refreshToken = (api.getState() as RootState).auth.refreshToken;
      const tokens = refreshToken
        ? await refreshTokens(refreshToken, rawBaseQuery, api, extraOptions)
        : null;
      if (tokens) {
        api.dispatch(credentialsReceived(tokens));
        result = await retrying(args, api, extraOptions);
      } else {
        api.dispatch(loggedOut());
      }
    } finally {
      release();
    }
  } else {
    // Another request refreshed while we were waiting: retry with the new token.
    await mutex.waitForUnlock();
    if ((api.getState() as RootState).auth.accessToken) {
      result = await retrying(args, api, extraOptions);
    }
  }

  return result;
};
