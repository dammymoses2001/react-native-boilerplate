import React from 'react';
import { Pressable } from 'react-native';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import { AlertCircle } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import { normalizeApiError } from '../../services/apiError';

const ErrorView = ({
  message = 'Something went wrong.',
  error,
  onRetry,
}: {
  /** Headline, e.g. "Could not load posts." */
  message?: string;
  /** RTK Query error; its normalised message is shown under the headline. */
  error?: FetchBaseQueryError | SerializedError;
  onRetry?: () => void;
}) => {
  const detail = error ? normalizeApiError(error).message : undefined;
  return (
    <Box flex={1} alignItems="center" justifyContent="center" px={32} py={48}>
      <AlertCircle size={34} color={storeTheme.danger} />
      <Text
        mt={12}
        color={storeTheme.textPrimary}
        fontSize={16}
        fontFamily={fontStyle.primarySemiBold}
        textAlign="center"
      >
        {message}
      </Text>
      {detail ? (
        <Text
          mt={6}
          color={storeTheme.textSub}
          fontSize={13}
          textAlign="center"
        >
          {detail}
        </Text>
      ) : null}
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          accessibilityRole="button"
          style={({ pressed }) => ({
            opacity: pressed ? 0.85 : 1,
            marginTop: 16,
          })}
        >
          <Box
            backgroundColor={storeTheme.brandPrimary}
            borderRadius={12}
            height={44}
            px={28}
            alignItems="center"
            justifyContent="center"
          >
            <Text
              color={storeTheme.white}
              fontSize={15}
              fontFamily={fontStyle.primarySemiBold}
            >
              Retry
            </Text>
          </Box>
        </Pressable>
      ) : null}
    </Box>
  );
};

export default ErrorView;
