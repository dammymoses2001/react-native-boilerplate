import React from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { type NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { UserRound } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import { useGetUsersQuery } from '../../features/users/usersApi';
import { LoadingView } from '../../components/ui/LoadingView';
import ErrorView from '../../components/ui/ErrorView';
import ErrorNotice from '../../components/ui/ErrorNotice';
import { usePullToRefresh } from '../../hooks/usePullToRefresh';
import ScreenContainer from '../../components/ui/ScreenContainer';
import type { RootStackParamList } from '../../navigation/types';

const styles = StyleSheet.create({
  listContent: {
    paddingTop: 16,
    paddingBottom: 32,
  },
});

const UsersScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: users, isLoading, isError, error, refetch } = useGetUsersQuery();
  const { refreshing, onRefresh } = usePullToRefresh(refetch);

  if (isLoading) {
    return <LoadingView message="Fetching users..." />;
  }

  if (!users) {
    return <ErrorView message="Could not load users." error={error} onRetry={refetch} />;
  }

  return (
    <ScreenContainer backgroundColor={storeTheme.pageBgLight}>
      <Box px={20} pt={8}>
        <Text color={storeTheme.textPrimary} fontSize={24} fontFamily={fontStyle.primaryBold}>
          Users
        </Text>
        <Text color={storeTheme.textSub} fontSize={13} mt={4}>
          GET /users
        </Text>
      </Box>

      {isError ? <ErrorNotice error={error} onRetry={onRefresh} /> : null}

      <FlatList
        data={users}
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
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('UserDetails', { userId: item.id })}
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
              flexDirection="row"
              alignItems="center"
            >
              <Box
                width={42}
                height={42}
                borderRadius={21}
                backgroundColor={storeTheme.tabActiveBg}
                alignItems="center"
                justifyContent="center"
              >
                <UserRound size={20} color={storeTheme.brandPrimary} />
              </Box>
              <Box ml={12} flex={1}>
                <Text color={storeTheme.textPrimary} fontSize={15} fontFamily={fontStyle.primarySemiBold}>
                  {item.name}
                </Text>
                <Text color={storeTheme.textSub} fontSize={12} mt={2}>
                  @{item.username} · {item.email}
                </Text>
              </Box>
            </Box>
          </Pressable>
        )}
      />
    </ScreenContainer>
  );
};

export default UsersScreen;
