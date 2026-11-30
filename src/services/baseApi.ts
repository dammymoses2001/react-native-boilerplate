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
  tagTypes: ['Posts', 'Post', 'Users', 'User', 'Todos', 'Todo', 'Comments'],
  endpoints: () => ({}),
});
