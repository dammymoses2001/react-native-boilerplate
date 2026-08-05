import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { Box, Text } from '../../themes/design-system';
import { fontStyle } from '../../themes/font';
import { storeTheme } from '../../themes/colors';

const Spinner = ({
  size = 28,
  color = storeTheme.brandPrimary,
  strokeWidth = 3,
}: {
  size?: number;
  color?: string;
  strokeWidth?: number;
}) => {
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 900,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [rotation]);

  const rotate = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={{ width: size, height: size }}>
      <Animated.View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
          borderColor: `${color}33`,
          borderTopColor: color,
          transform: [{ rotate }],
        }}
      />
    </View>
  );
};

const LoadingView = ({
  message = 'Loading...',
}: {
  message?: string;
}) => (
  <Box flex={1} alignItems="center" justifyContent="center" py={48}>
    <Spinner size={30} />
    <Text mt={14} color={storeTheme.textSub} fontSize={14} fontFamily={fontStyle.primaryMedium}>
      {message}
    </Text>
  </Box>
);

export { LoadingView, Spinner };
export default LoadingView;
