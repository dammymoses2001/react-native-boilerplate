import { baseApi } from '../../services/baseApi';
import type { User } from '../../types/jsonplaceholder';

export const usersApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getUsers: build.query<User[], void>({
      query: () => '/users',
      providesTags: result =>
        result
          ? [...result.map(u => ({ type: 'Users' as const, id: u.id })), { type: 'Users' as const, id: 'LIST' }]
          : [{ type: 'Users' as const, id: 'LIST' }],
    }),
    getUserById: build.query<User, number>({
      query: id => `/users/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Users' as const, id }],
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery } = usersApi;
