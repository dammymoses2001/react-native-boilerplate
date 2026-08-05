import { baseApi } from '../../services/baseApi';
import type { Comment, Post } from '../../types/jsonplaceholder';

/**
 * Posts feature endpoints.
 * Queries cache by tag so mutations can invalidate them automatically.
 */
export const postsApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getPosts: build.query<Post[], void>({
      query: () => '/posts',
      providesTags: result =>
        result
          ? [...result.map(p => ({ type: 'Posts' as const, id: p.id })), { type: 'Posts' as const, id: 'LIST' }]
          : [{ type: 'Posts' as const, id: 'LIST' }],
    }),
    getPostById: build.query<Post, number>({
      query: id => `/posts/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Posts' as const, id }],
    }),
    getCommentsByPost: build.query<Comment[], number>({
      query: postId => `/posts/${postId}/comments`,
      providesTags: (_result, _error, postId) => [{ type: 'Comments' as const, id: postId }],
    }),
    createPost: build.mutation<Post, Partial<Post>>({
      query: body => ({ url: '/posts', method: 'POST', body }),
      invalidatesTags: [{ type: 'Posts' as const, id: 'LIST' }],
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostByIdQuery,
  useGetCommentsByPostQuery,
  useCreatePostMutation,
} = postsApi;
