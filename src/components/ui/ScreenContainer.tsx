import React, { type ReactNode, useContext } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import { type Edge, SafeAreaView } from 'react-native-safe-area-context';

const EDGES_WITH_TAB_BAR: Edge[] = ['top', 'left', 'right'];
const EDGES_ALL: Edge[] = ['top', 'left', 'right', 'bottom'];

/**
 * Safe-area edges for the current screen. Inside the bottom tab navigator the
 * tab bar already pads for the bottom inset, so only top/left/right apply.
 */
export const useScreenEdges = (): Edge[] => {
  const tabBarHeight = useContext(BottomTabBarHeightContext);
  return tabBarHeight === undefined ? EDGES_ALL : EDGES_WITH_TAB_BAR;
};

/**
 * Root wrapper for screens that don't use PageContainer. Applies the
 * safe-area insets (status bar / Dynamic Island / notch, and the Android
 * system bars when edge-to-edge is enabled).
 */
const ScreenContainer = ({
  children,
  backgroundColor,
  edges,
  style,
}: {
  children: ReactNode;
  backgroundColor?: string;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
}) => {
  const defaultEdges = useScreenEdges();
  return (
    <SafeAreaView
      edges={edges ?? defaultEdges}
      style={[styles.container, { backgroundColor }, style]}
    >
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ScreenContainer;
