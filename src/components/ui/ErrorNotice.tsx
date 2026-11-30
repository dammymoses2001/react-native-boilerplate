import React from 'react';
import { Pressable } from 'react-native';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import { AlertCircle } from 'lucide-react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';
import { normalizeApiError } from '../../services/apiError';

/**
 * Inline banner for a failed *refetch* while cached data is still shown.
 * Use ErrorView instead when there is no data to show at all.
 */
const ErrorNotice = ({
  error,
  onRetry,
  mx = 20,
  mt = 12,
}: {
  error?: FetchBaseQueryError | SerializedError;
  onRetry?: () => void;
  mx?: number;
  mt?: number;
}) => (
  <Box
    mx={mx}
    mt={mt}
    px={14}
    py={10}
    borderRadius={12}
    borderWidth={1}
    borderColor={`${storeTheme.danger}40`}
    backgroundColor={`${storeTheme.danger}10`}
    flexDirection="row"
    alignItems="center"
    accessibilityRole="alert"
  >
    <AlertCircle size={16} color={storeTheme.danger} />
    <Text ml={8} flex={1} fontSize={13} color={storeTheme.textPrimary}>
      Couldn’t refresh. Showing saved data. {normalizeApiError(error).message}
    </Text>
    {onRetry ? (
      <Pressable onPress={onRetry} accessibilityRole="button" hitSlop={8}>
        <Text
          ml={8}
          fontSize={13}
          color={storeTheme.danger}
          fontFamily={fontStyle.primarySemiBold}
        >
          Retry
        </Text>
      </Pressable>
    ) : null}
  </Box>
);

export default ErrorNotice;
