import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, RefreshControl, StyleSheet } from 'react-native';
import { Check } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import { useGetTodosQuery, useUpdateTodoMutation } from '../../features/todos/todosApi';
import { LoadingView } from '../../components/ui/LoadingView';
import ErrorView from '../../components/ui/ErrorView';
import ErrorNotice from '../../components/ui/ErrorNotice';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import ScreenContainer from '../../components/ui/ScreenContainer';
import type { Todo } from '../../types/jsonplaceholder';

const styles = StyleSheet.create({
  listContent: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  strikethrough: {
    textDecorationLine: 'line-through',
  },
});

type Filter = 'all' | 'active' | 'done';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'done', label: 'Done' },
];

const TodosScreen = () => {
  const [filter, setFilter] = useState<Filter>('all');
  const { data: todos, isLoading, isError, error, refetch } = useGetTodosQuery();
  const { refreshing, onRefresh } = usePullToRefresh(refetch);
  const [updateTodo] = useUpdateTodoMutation();
  // Track in-flight toggles per todo so only the row being saved is disabled.
  const [pendingIds, setPendingIds] = useState<ReadonlySet<number>>(new Set());

  const visible = useMemo(() => {
    if (!todos) {
      return [];
    }
    if (filter === 'active') {
      return todos.filter(t => !t.completed);
    }
    if (filter === 'done') {
      return todos.filter(t => t.completed);
    }
    return todos;
  }, [todos, filter]);

  const onToggle = (todo: Todo) => {
    setPendingIds(prev => new Set(prev).add(todo.id));
    updateTodo({ id: todo.id, completed: !todo.completed })
      .unwrap()
      .catch(() => {
        // Rolled back in onQueryStarted; nothing else to do here.
      })
      .finally(() => {
        setPendingIds(prev => {
          const next = new Set(prev);
          next.delete(todo.id);
          return next;
        });
      });
  };

  if (isLoading) {
    return <LoadingView message="Fetching todos..." />;
  }

  if (!todos) {
    return <ErrorView message="Could not load todos." error={error} onRetry={refetch} />;
  }

  return (
    <ScreenContainer backgroundColor={storeTheme.pageBgLight}>
      <Box px={20} pt={8}>
        <Text color={storeTheme.textPrimary} fontSize={24} fontFamily={fontStyle.primaryBold}>
          Todos
        </Text>
        <Text color={storeTheme.textSub} fontSize={13} mt={4}>
          PATCH /todos/:id · optimistic updates
        </Text>
      </Box>

      <Box flexDirection="row" gap={10} px={20} mt={14}>
        {FILTERS.map(item => (
          <Pressable
            key={item.key}
            onPress={() => setFilter(item.key)}
            accessibilityRole="button"
          >
            <Box
              px={16}
              py={8}
              borderRadius={20}
              backgroundColor={filter === item.key ? storeTheme.brandPrimary : storeTheme.cardLight}
              borderWidth={1}
              borderColor={storeTheme.border}
            >
              <Text
                color={filter === item.key ? storeTheme.white : storeTheme.textSub}
                fontSize={13}
                fontFamily={fontStyle.primarySemiBold}
              >
                {item.label}
              </Text>
            </Box>
          </Pressable>
        ))}
      </Box>

      {isError ? <ErrorNotice error={error} onRetry={onRefresh} /> : null}

      <FlatList
        data={visible}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={storeTheme.brandPrimary}
            colors={[storeTheme.brandPrimary]}
          />
        }
        ListEmptyComponent={
          <Text color={storeTheme.textSub} fontSize={13} px={20}>
            No todos in this view.
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onToggle(item)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: item.completed }}
            disabled={pendingIds.has(item.id)}
            style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}
          >
            <Box
              mx={20}
              mb={10}
              backgroundColor={storeTheme.cardLight}
              borderWidth={1}
              borderColor={storeTheme.border}
              borderRadius={14}
              px={14}
              py={13}
              flexDirection="row"
              alignItems="center"
            >
              <Box
                width={26}
                height={26}
                borderRadius={13}
                borderWidth={2}
                borderColor={item.completed ? storeTheme.brandPrimary : storeTheme.border}
                backgroundColor={item.completed ? storeTheme.brandPrimary : 'transparent'}
                alignItems="center"
                justifyContent="center"
              >
                {item.completed ? <Check size={14} color={storeTheme.white} strokeWidth={3} /> : null}
              </Box>
              <Text
                ml={12}
                flex={1}
                color={storeTheme.textPrimary}
                fontSize={14}
                fontFamily={fontStyle.primaryMedium}
                style={item.completed ? styles.strikethrough : undefined}
                opacity={item.completed ? 0.6 : 1}
              >
                {item.title}
              </Text>
            </Box>
          </Pressable>
        )}
      />
    </ScreenContainer>
  );
};

export default TodosScreen;
