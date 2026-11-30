import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseQuery';

/**
 * Root API definition. Endpoints live per-feature and are injected with
 * `injectEndpoints` (see the folders under src/features). Auth headers,
 * timeout, retries and 401 re-auth live in ./baseQuery.ts.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  // One tag type per resource; single items use { type, id }, lists add id 'LIST'.
  tagTypes: ['Posts', 'Users', 'Todos', 'Comments'],
  // Cache unused data for 5 minutes (default 60s).
  keepUnusedDataFor: 300,
  // Refetch when the app returns to the foreground / the network reconnects
  // (wired up for React Native in src/app/listeners.ts).
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: () => ({}),
});
