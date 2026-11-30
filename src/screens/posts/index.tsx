import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  TextInput,
} from 'react-native';
import { type NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Search } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import { useGetPostsQuery } from '../../features/posts/postsApi';
import { LoadingView } from '../../components/ui/LoadingView';
import ErrorView from '../../components/ui/ErrorView';
import ErrorNotice from '../../components/ui/ErrorNotice';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import ScreenContainer from '../../components/ui/ScreenContainer';
import type { RootStackParamList } from '../../navigation/types';

const PostsScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = useState('');
  const {
    data: posts,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetPostsQuery();
  const { refreshing, onRefresh } = usePullToRefresh(refetch);

  const filtered = useMemo(() => {
    if (!posts) {
      return [];
    }
    const q = query.trim().toLowerCase();
    return q
      ? posts.filter(p => p.title.toLowerCase().includes(q))
      : posts;
  }, [posts, query]);

  if (isLoading) {
    return <LoadingView message="Fetching posts..." />;
  }

  if (!posts) {
    return <ErrorView message="Could not load posts." error={error} onRetry={refetch} />;
  }

  return (
    <ScreenContainer backgroundColor={storeTheme.pageBgLight}>
      <Box px={20} pt={8}>
        <Text color={storeTheme.textPrimary} fontSize={24} fontFamily={fontStyle.primaryBold}>
          Posts
        </Text>
        <Text color={storeTheme.textSub} fontSize={13} mt={4}>
          GET /posts · search filters locally
        </Text>
      </Box>

      <Box px={20} mt={14}>
        <Box
          flexDirection="row"
          alignItems="center"
          backgroundColor={storeTheme.cardLight}
          borderWidth={1}
          borderColor={storeTheme.border}
          borderRadius={14}
          px={14}
          height={48}
        >
          <Search size={18} color={storeTheme.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Filter by title"
            placeholderTextColor={storeTheme.textMuted}
            style={styles.input}
          />
        </Box>
      </Box>

      {isError ? <ErrorNotice error={error} onRetry={onRefresh} /> : null}

      <FlatList
        data={filtered}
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
            No posts match "{query}".
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('PostDetails', { postId: item.id })}
            accessibilityRole="button"
            style={({ pressed }) => ({ opacity: pressed ? 0.9 : 1 })}
          >
            <Box
              mx={20}
              mb={10}
              backgroundColor={storeTheme.cardLight}
              borderWidth={1}
              borderColor={storeTheme.border}
              borderRadius={16}
              px={16}
              py={14}
            >
              <Text color={storeTheme.textPrimary} fontSize={15} fontFamily={fontStyle.primarySemiBold}>
                {item.title}
              </Text>
              <Text color={storeTheme.textSub} fontSize={12} mt={4} numberOfLines={2}>
                {item.body}
              </Text>
            </Box>
          </Pressable>
        )}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: storeTheme.textPrimary,
    fontFamily: fontStyle.primary,
    paddingVertical: 0,
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 32,
  },
});

export default PostsScreen;
