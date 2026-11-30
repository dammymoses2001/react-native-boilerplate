import { baseApi } from '../../services/baseApi';
import type { Todo } from '../../types/jsonplaceholder';

export const todosApi = baseApi.injectEndpoints({
  endpoints: build => ({
    getTodos: build.query<Todo[], void>({
      query: () => '/todos',
      providesTags: result =>
        result
          ? [...result.map(t => ({ type: 'Todos' as const, id: t.id })), { type: 'Todos' as const, id: 'LIST' }]
          : [{ type: 'Todos' as const, id: 'LIST' }],
    }),
  }),
});

export const { useGetTodosQuery } = todosApi;

/**
 * Mutation with optimistic update — flips the todo in the cache immediately,
 * then rolls it back if the PATCH fails. `todosApi` already knows `getTodos`,
 * so `updateQueryData` is fully typed.
 */
export const { useUpdateTodoMutation } = todosApi.injectEndpoints({
  endpoints: build => ({
    updateTodo: build.mutation<Todo, { id: number; completed: boolean }>({
      query: ({ id, completed }) => ({
        url: `/todos/${id}`,
        method: 'PATCH',
        body: { completed },
      }),
      async onQueryStarted({ id, completed }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          todosApi.util.updateQueryData('getTodos', undefined, draft => {
            const todo = draft.find(t => t.id === id);
            if (todo) {
              todo.completed = completed;
            }
          }),
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      // No invalidatesTags: the optimistic patch above is the source of truth.
      // Invalidating would refetch the whole list right after the PATCH and
      // (with a non-persisting backend like JSONPlaceholder) revert the toggle.
    }),
  }),
});
