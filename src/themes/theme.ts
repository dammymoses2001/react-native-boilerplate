/**
 * Emotion theme consumed by styled-system.
 *
 * Numbers always mean points (see design-system/system.ts), so these scales
 * are *named tokens* only: `p="md"` -> 16, `p={16}` -> 16.
 */
export const space = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const fontSizes = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 24,
  xxl: 32,
} as const;

export const appTheme = {
  space,
  fontSizes,
};

export type AppTheme = typeof appTheme;

export default appTheme;
