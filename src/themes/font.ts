import { Platform } from 'react-native';

/**
 * System fonts — no custom font files needed in this boilerplate.
 * Swap in a custom font (e.g. Plus Jakarta Sans) by replacing these values
 * and linking the font files with `npx react-native-asset`.
 */
export const fontStyle = {
  primary: Platform.select({ ios: 'System', default: 'Roboto' }) ?? undefined,
  primaryMedium: Platform.select({ ios: 'System', default: 'Roboto' }) ?? undefined,
  primarySemiBold: Platform.select({ ios: 'System', default: 'Roboto' }) ?? undefined,
  primaryBold: Platform.select({ ios: 'System', default: 'Roboto' }) ?? undefined,
  primaryExtraBold: Platform.select({ ios: 'System', default: 'Roboto' }) ?? undefined,
  primaryLight: Platform.select({ ios: 'System', default: 'Roboto' }) ?? undefined,
};
