import React from 'react';
import { StyleSheet } from 'react-native';
import { useRoute, type RouteProp } from '@react-navigation/native';
import { Building2, Globe, Mail, MapPin, Phone } from 'lucide-react-native';
import PageContainer from '../../themes/pageContainer';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import ScreenHeader from '../../components/ui/ScreenHeader';
import { LoadingView } from '../../components/ui/LoadingView';
import ErrorView from '../../components/ui/ErrorView';
import ErrorNotice from '../../components/ui/ErrorNotice';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import { useGetPostsByUserQuery, useGetUserByIdQuery } from '../../features/users/usersApi';
import type { RootStackParamList } from '../../navigation/types';

const styles = StyleSheet.create({
  rowIcon: {
    marginTop: 2,
  },
});

type UserDetailsRoute = RouteProp<RootStackParamList, 'UserDetails'>;

const DETAIL_ROWS = [
  { icon: Mail, label: 'Email' },
  { icon: Phone, label: 'Phone' },
  { icon: Globe, label: 'Website' },
  { icon: Building2, label: 'Company' },
  { icon: MapPin, label: 'Address' },
];

const UserDetailsScreen = () => {
  const { userId } = useRoute<UserDetailsRoute>().params;
  const { data: user, isLoading, isError, error, refetch } = useGetUserByIdQuery(userId);
  // GET /users/:id/posts instead of downloading every post and filtering.
  const { data: userPosts = [], refetch: refetchPosts } = useGetPostsByUserQuery(userId);
  const { refreshing, onRefresh } = usePullToRefresh(refetch, refetchPosts);

  if (isLoading) {
    return <LoadingView message="Loading user..." />;
  }

  if (!user) {
    return <ErrorView message="Could not load this user." error={error} onRetry={refetch} />;
  }

  const address = user.address
    ? `${user.address.suite}, ${user.address.street}, ${user.address.city}`
    : '—';
  const rowValues = [
    user.email,
    user.phone,
    user.website,
    user.company?.name ?? '—',
    address,
  ];

  return (
    <PageContainer bg={storeTheme.pageBgLight} refreshing={refreshing} onRefresh={onRefresh}>
      <Box px={20} pt={8}>
        <ScreenHeader title="User" />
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
          <Text color={storeTheme.textPrimary} fontSize={20} fontFamily={fontStyle.primaryBold}>
            {user.name}
          </Text>
          <Text color={storeTheme.textSub} fontSize={13} mt={2}>
            @{user.username}
          </Text>

          <Box mt={14} gap={10}>
            {DETAIL_ROWS.map((row, index) => {
              const Icon = row.icon;
              return (
                <Box key={row.label} flexDirection="row" alignItems="flex-start">
                  <Icon size={16} color={storeTheme.textMuted} style={styles.rowIcon} />
                  <Box ml={10} flex={1}>
                    <Text color={storeTheme.textMuted} fontSize={11} textTransform="uppercase">
                      {row.label}
                    </Text>
                    <Text color={storeTheme.textPrimary} fontSize={14}>
                      {rowValues[index]}
                    </Text>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>

      <Box px={20} mt={20}>
        <Text color={storeTheme.textPrimary} fontSize={15} fontFamily={fontStyle.primarySemiBold} mb={10}>
          Posts by {user.name.split(' ')[0]} ({userPosts.length})
        </Text>
        {userPosts.length ? (
          <Box gap={10}>
            {userPosts.map(post => (
              <Box
                key={post.id}
                backgroundColor={storeTheme.cardLight}
                borderWidth={1}
                borderColor={storeTheme.border}
                borderRadius={14}
                px={14}
                py={12}
              >
                <Text color={storeTheme.textPrimary} fontSize={13} fontFamily={fontStyle.primarySemiBold}>
                  {post.title}
                </Text>
              </Box>
            ))}
          </Box>
        ) : (
          <Text color={storeTheme.textSub} fontSize={13}>
            No posts for this user.
          </Text>
        )}
      </Box>
    </PageContainer>
  );
};

export default UserDetailsScreen;
