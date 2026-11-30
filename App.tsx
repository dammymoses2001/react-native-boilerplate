/**
 * RN Boilerplate
 * React Native + Redux Toolkit (RTK Query) + JSONPlaceholder.
 *
 * Structure:
 *   src/app         — Redux store + typed hooks
 *   src/services    — base RTK Query API definition
 *   src/features    — per-feature injected endpoints + hooks
 *   src/screens     — example screens that consume the hooks
 *   src/navigation  — React Navigation stacks + tabs
 *   src/themes      — Emotion/styled-system design system
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '@emotion/react';
import { store } from './src/app/store';
import { setupRtkQueryListeners } from './src/app/listeners';
import RootNavigator from './src/navigation/RootNavigator';
import appTheme from './src/themes/theme';

function App() {
  // refetchOnFocus / refetchOnReconnect for RTK Query (AppState + NetInfo).
  useEffect(() => setupRtkQueryListeners(store.dispatch), []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider theme={appTheme}>
          <StatusBar barStyle="dark-content" />
          <RootNavigator />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
