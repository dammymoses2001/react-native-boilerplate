import { AppState, type AppStateStatus } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { setupListeners } from '@reduxjs/toolkit/query';
import type { AppDispatch } from './store';

/**
 * React Native version of RTK Query's setupListeners: the default uses
 * window focus/online events, which don't exist in RN. Enables
 * refetchOnFocus (app returns to foreground) and refetchOnReconnect
 * (network comes back). Returns an unsubscribe function.
 */
export const setupRtkQueryListeners = (dispatch: AppDispatch) =>
  setupListeners(
    dispatch,
    (_dispatch, { onFocus, onFocusLost, onOnline, onOffline }) => {
      let appState: AppStateStatus | null | undefined =
        AppState.currentState as AppStateStatus | null;
      const appStateSub = AppState.addEventListener('change', next => {
        if (next === 'active' && appState !== 'active') {
          onFocus();
        } else if (next !== 'active' && appState === 'active') {
          onFocusLost();
        }
        appState = next;
      });

      let online: boolean | null = null;
      const unsubscribeNetInfo = NetInfo.addEventListener(state => {
        const isOnline =
          state.isConnected !== false && state.isInternetReachable !== false;
        if (online !== null && isOnline !== online) {
          if (isOnline) {
            onOnline();
          } else {
            onOffline();
          }
        }
        online = isOnline;
      });

      return () => {
        appStateSub.remove();
        unsubscribeNetInfo();
      };
    },
  );
