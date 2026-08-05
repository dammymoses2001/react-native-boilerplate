import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';

const ScreenHeader = ({
  title,
  right,
}: {
  title: string;
  right?: React.ReactNode;
}) => {
  const navigation = useNavigation();

  return (
    <Box
      pt={0}
      pb={16}
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
    >
      <Box flexDirection="row" alignItems="center">
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          hitSlop={12}
          style={styles.backButton}
        >
          <ChevronLeft size={24} color={storeTheme.textPrimary} />
        </Pressable>
        <Text
          ml={10}
          color={storeTheme.textPrimary}
          fontSize={20}
          fontFamily={fontStyle.primaryBold}
        >
          {title}
        </Text>
      </Box>
      {right}
    </Box>
  );
};

const styles = StyleSheet.create({
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: storeTheme.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ScreenHeader;
