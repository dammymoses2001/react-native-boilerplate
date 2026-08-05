import React, { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  type ScrollViewProps,
  StatusBar,
  StyleSheet,
  View,
  type ViewProps,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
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
  const headerTopInset = Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;
  const headerTopPadding = headerTopInset + paddingHeaderTop;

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
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <StatusBar
        barStyle={backgroundColor === colors.black ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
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
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
  },
  content: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
  },
});

export default PageContainer;
