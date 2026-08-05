import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../config';

/**
 * Root API definition. Endpoints live per-feature and are injected with
 * `injectEndpoints` (see the folders under src/features). Add a baseQuery
 * wrapper here for auth headers, retries, or a custom fetch implementation.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['Posts', 'Post', 'Users', 'User', 'Todos', 'Todo', 'Comments'],
  endpoints: () => ({}),
});
