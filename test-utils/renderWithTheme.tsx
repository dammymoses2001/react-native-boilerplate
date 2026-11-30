import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { ThemeProvider } from '@emotion/react';
import appTheme from '../src/themes/theme';

/** Wrap a component in the app's Emotion ThemeProvider for tests. */
export const withTheme = (ui: React.ReactElement) => (
  <ThemeProvider theme={appTheme}>{ui}</ThemeProvider>
);

export const renderWithTheme = async (ui: React.ReactElement) => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(withTheme(ui));
  });
  return renderer;
};
