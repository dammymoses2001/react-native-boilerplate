import React from 'react';
import { Pressable } from 'react-native';
import { AlertCircle } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';

const ErrorView = ({
  message = 'Something went wrong.',
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) => (
  <Box flex={1} alignItems="center" justifyContent="center" px={32} py={48}>
    <AlertCircle size={34} color={storeTheme.danger} />
    <Text mt={12} color={storeTheme.textPrimary} fontSize={16} fontFamily={fontStyle.primarySemiBold} textAlign="center">
      {message}
    </Text>
    {onRetry ? (
      <Pressable
        onPress={onRetry}
        accessibilityRole="button"
        style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1, marginTop: 16 })}
      >
        <Box
          backgroundColor={storeTheme.brandPrimary}
          borderRadius={12}
          height={44}
          px={28}
          alignItems="center"
          justifyContent="center"
        >
          <Text color={storeTheme.white} fontSize={15} fontFamily={fontStyle.primarySemiBold}>
            Retry
          </Text>
        </Box>
      </Pressable>
    ) : null}
  </Box>
);

export default ErrorView;
