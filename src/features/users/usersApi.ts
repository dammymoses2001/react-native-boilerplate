import { baseApi } from '../../services/baseApi';
import type { Post, User } from '../../types/jsonplaceholder';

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
    getPostsByUser: build.query<Post[], number>({
      query: userId => `/users/${userId}/posts`,
      providesTags: (result, _error, userId) => [
        ...(result ?? []).map(p => ({ type: 'Posts' as const, id: p.id })),
        { type: 'Posts' as const, id: `USER-${userId}` },
        { type: 'Posts' as const, id: 'LIST' },
      ],
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery, useGetPostsByUserQuery } = usersApi;
