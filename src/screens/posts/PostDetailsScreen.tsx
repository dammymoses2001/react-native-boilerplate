import React from 'react';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { MessageSquare } from 'lucide-react-native';
import PageContainer from '../../themes/pageContainer';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import ScreenHeader from '../../components/ui/ScreenHeader';
import { LoadingView } from '../../components/ui/LoadingView';
import ErrorView from '../../components/ui/ErrorView';
import ErrorNotice from '../../components/ui/ErrorNotice';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import {
  useGetPostByIdQuery,
  useGetCommentsByPostQuery,
} from '../../features/posts/postsApi';
import type { RootStackParamList } from '../../navigation/types';

type PostDetailsRoute = RouteProp<RootStackParamList, 'PostDetails'>;

const PostDetailsScreen = () => {
  const { postId } = useRoute<PostDetailsRoute>().params;
  const {
    data: post,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetPostByIdQuery(postId);
  const { data: comments, refetch: refetchComments } = useGetCommentsByPostQuery(postId);
  const { refreshing, onRefresh } = usePullToRefresh(refetch, refetchComments);

  if (isLoading) {
    return <LoadingView message="Loading post..." />;
  }

  if (!post) {
    return <ErrorView message="Could not load this post." error={error} onRetry={refetch} />;
  }

  return (
    <PageContainer bg={storeTheme.pageBgLight} refreshing={refreshing} onRefresh={onRefresh}>
      <Box px={20} pt={8}>
        <ScreenHeader title="Post" />
      </Box>
      {isError ? <ErrorNotice error={error} onRetry={onRefresh} mt={0} /> : null}

      <Box px={20}>
        <Box
          backgroundColor={storeTheme.cardLight}
          borderWidth={1}
          borderColor={storeTheme.border}
          borderRadius={16}
          px={16}
          py={16}
        >
          <Text color={storeTheme.textPrimary} fontSize={18} fontFamily={fontStyle.primaryBold}>
            {post.title}
          </Text>
          <Text color={storeTheme.textSub} fontSize={14} mt={8} lineHeight={22}>
            {post.body}
          </Text>
        </Box>
      </Box>

      <Box px={20} mt={20}>
        <Box flexDirection="row" alignItems="center" mb={10}>
          <MessageSquare size={16} color={storeTheme.textSub} />
          <Text ml={6} color={storeTheme.textPrimary} fontSize={15} fontFamily={fontStyle.primarySemiBold}>
            Comments ({comments?.length ?? 0})
          </Text>
        </Box>
        {comments?.length ? (
          <Box gap={10}>
            {comments.map(comment => (
              <Box
                key={comment.id}
                backgroundColor={storeTheme.cardLight}
                borderWidth={1}
                borderColor={storeTheme.border}
                borderRadius={14}
                px={14}
                py={12}
              >
                <Text color={storeTheme.textPrimary} fontSize={13} fontFamily={fontStyle.primarySemiBold}>
                  {comment.name}
                </Text>
                <Text color={storeTheme.textMuted} fontSize={11} mt={1}>
                  {comment.email}
                </Text>
                <Text color={storeTheme.textSub} fontSize={13} mt={6}>
                  {comment.body}
                </Text>
              </Box>
            ))}
          </Box>
        ) : (
          <Text color={storeTheme.textSub} fontSize={13}>
            No comments yet.
          </Text>
        )}
      </Box>
    </PageContainer>
  );
};

export default PostDetailsScreen;
