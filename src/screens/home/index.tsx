import React from 'react';
import { Pressable } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { ArrowRight } from 'lucide-react-native';
import PageContainer from '../../themes/pageContainer';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import type { MainTabParamList } from '../../navigation/types';

const FEATURES = [
  {
    key: 'Posts' as const,
    title: 'RTK Query — queries',
    description: 'Fetch + cache posts, search locally, view comments.',
  },
  {
    key: 'Users' as const,
    title: 'RTK Query — relationships',
    description: 'Users and their posts, powered by the same cached data.',
  },
  {
    key: 'Todos' as const,
    title: 'RTK Query — mutations',
    description: 'Optimistic updates with automatic rollback on failure.',
  },
];

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<MainTabParamList>>();

  return (
    <PageContainer bg={storeTheme.pageBgLight}>
      <Box px={20} pt={8}>
        <Text color={storeTheme.textPrimary} fontSize={26} fontFamily={fontStyle.primaryExtraBold}>
          RN Boilerplate
        </Text>
        <Text color={storeTheme.textSub} fontSize={13} mt={4}>
          React Native · Redux Toolkit · RTK Query · JSONPlaceholder
        </Text>
      </Box>

      <Box px={20} mt={24}>
        <Text color={storeTheme.textPrimary} fontSize={16} fontFamily={fontStyle.primaryBold} mb={12}>
          What's inside
        </Text>
        <Box gap={10}>
          {FEATURES.map(feature => (
            <Pressable
              key={feature.key}
              onPress={() => navigation.navigate(feature.key)}
              accessibilityRole="button"
            >
              <Box
                backgroundColor={storeTheme.cardLight}
                borderWidth={1}
                borderColor={storeTheme.border}
                borderRadius={16}
                px={16}
                py={14}
              >
                <Box flexDirection="row" alignItems="center" justifyContent="space-between">
                  <Text color={storeTheme.textPrimary} fontSize={15} fontFamily={fontStyle.primarySemiBold}>
                    {feature.title}
                  </Text>
                  <ArrowRight size={16} color={storeTheme.textMuted} />
                </Box>
                <Text color={storeTheme.textSub} fontSize={12} mt={4}>
                  {feature.description}
                </Text>
              </Box>
            </Pressable>
          ))}
        </Box>
      </Box>

      <Box px={20} mt={28}>
        <Text color={storeTheme.textSub} fontSize={13} textAlign="center">
          Tap a card or open the tabs below.
        </Text>
      </Box>
    </PageContainer>
  );
};

export default HomeScreen;
