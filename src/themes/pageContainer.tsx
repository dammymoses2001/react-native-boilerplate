import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  type ScrollViewProps,
  StatusBar,
  StyleSheet,
  View,
  type ViewProps,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScreenEdges } from '../components/ui/ScreenContainer';
import { Box } from './design-system';
import { colors, storeTheme } from './colors';

interface PageContainerProps {
  children: ReactNode;
  scrollable?: boolean;
  header?: ReactNode;
  keyboardAvoiding?: boolean;
  bg?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  paddingHeaderTop?: number;
  footerBottomMargin?: number;
  footerHorizontial?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
  footer?: ReactNode;
  [key: string]: any;
}

const PageContainer = ({
  children,
  scrollable = true,
  keyboardAvoiding = true,
  bg,
  contentContainerStyle,
  header,
  footer,
  paddingHeaderTop = 0,
  footerHorizontial = 20,
  footerBottomMargin = 20,
  refreshing = false,
  onRefresh,
  ...props
}: PageContainerProps) => {
  const backgroundColor = bg ?? colors.white;
  const Container = scrollable ? ScrollView : View;
  // Top inset (status bar / Dynamic Island, Android edge-to-edge) is applied
  // by SafeAreaView below, so no manual StatusBar.currentHeight padding here.
  const headerTopPadding = paddingHeaderTop;
  const edges = useScreenEdges();

  const { onScroll: userOnScroll, ...restScrollProps } = props as ScrollViewProps & Record<string, unknown>;

  const containerProps: ScrollViewProps | ViewProps = scrollable
    ? {
        contentContainerStyle: [styles.scrollContent, contentContainerStyle],
        showsVerticalScrollIndicator: false,
        refreshControl: onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={storeTheme.brandPrimary}
            colors={[storeTheme.brandPrimary]}
            progressBackgroundColor={colors.white}
          />
        ) : undefined,
        onScroll: userOnScroll,
        ...restScrollProps,
      }
    : {
        style: [styles.content, contentContainerStyle],
        ...restScrollProps,
      };

  const content = (
    <SafeAreaView
      edges={edges}
      style={[styles.container, { backgroundColor }]}
    >
      <StatusBar
        barStyle={backgroundColor === colors.black ? 'light-content' : 'dark-content'}
      />
      {header ? <Box px={20} pt={headerTopPadding}>{header}</Box> : null}
      <Container {...(containerProps as any)}>{children}</Container>
      {footer ? (
        <Box
          px={footerHorizontial}
          pb={Platform.OS === 'ios' ? 0 : 20}
          mb={footerBottomMargin}
        >
          {footer}
        </Box>
      ) : null}
    </SafeAreaView>
  );

  if (keyboardAvoiding) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        {content}
      </KeyboardAvoidingView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
  },
});

export default PageContainer;
