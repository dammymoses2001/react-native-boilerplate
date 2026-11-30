import { system, type Config, type ConfigStyle } from 'styled-system';

/**
 * Point-based styled-system parsers.
 *
 * Stock styled-system treats integers as *indexes* into theme scales
 * (`p={4}` -> theme.space[4]) and falls back to its default scale
 * ([0, 4, 8, 16, 32, ...]) when no theme is present, so `p={4}` can become 32
 * while `p={4.2}` passes through. It also forwards strings like '4px', which
 * React Native silently ignores.
 *
 * These parsers make numbers always mean points, accept 'Npx' / 'N' strings,
 * and still allow named theme tokens (e.g. `p="md"` -> theme.space.md).
 * Percentages and keywords ('50%', 'auto') pass through unchanged.
 */

const NUMERIC = /^(-?\d*\.?\d+)(px)?$/;

/** Convert a style value to React Native points where possible. */
export const toPoints = (value: unknown): unknown => {
  if (typeof value === 'string') {
    const match = value.trim().match(NUMERIC);
    if (match) {
      return Number(match[1]);
    }
  }
  return value;
};

/**
 * styled-system transform: named token lookup (object scales only), then
 * conversion to points. Numbers never index into a scale.
 */
export const pointTransform = (value: unknown, scale?: unknown): unknown => {
  if (
    typeof value === 'string' &&
    scale &&
    typeof scale === 'object' &&
    !Array.isArray(scale) &&
    value in (scale as Record<string, unknown>)
  ) {
    return toPoints((scale as Record<string, unknown>)[value]);
  }
  if (
    typeof value === 'string' &&
    value.startsWith('-') &&
    scale &&
    typeof scale === 'object'
  ) {
    // Negative token, e.g. m="-md".
    const token = value.slice(1);
    const scaled = (scale as Record<string, unknown>)[token];
    if (scaled !== undefined && !Array.isArray(scale)) {
      const n = toPoints(scaled);
      return typeof n === 'number' ? -n : n;
    }
  }
  return toPoints(value);
};

const sp = (properties: ConfigStyle['properties']): ConfigStyle => ({
  properties,
  scale: 'space',
  transform: pointTransform,
});

const spaceConfig: Config = {
  margin: sp(['margin']),
  m: sp(['margin']),
  marginTop: sp(['marginTop']),
  mt: sp(['marginTop']),
  marginRight: sp(['marginRight']),
  mr: sp(['marginRight']),
  marginBottom: sp(['marginBottom']),
  mb: sp(['marginBottom']),
  marginLeft: sp(['marginLeft']),
  ml: sp(['marginLeft']),
  marginX: sp(['marginLeft', 'marginRight']),
  mx: sp(['marginLeft', 'marginRight']),
  marginY: sp(['marginTop', 'marginBottom']),
  my: sp(['marginTop', 'marginBottom']),
  padding: sp(['padding']),
  p: sp(['padding']),
  paddingTop: sp(['paddingTop']),
  pt: sp(['paddingTop']),
  paddingRight: sp(['paddingRight']),
  pr: sp(['paddingRight']),
  paddingBottom: sp(['paddingBottom']),
  pb: sp(['paddingBottom']),
  paddingLeft: sp(['paddingLeft']),
  pl: sp(['paddingLeft']),
  paddingX: sp(['paddingLeft', 'paddingRight']),
  px: sp(['paddingLeft', 'paddingRight']),
  paddingY: sp(['paddingTop', 'paddingBottom']),
  py: sp(['paddingTop', 'paddingBottom']),
};

/** margin/padding props (m, p, mx, py, ...) where numbers are points. */
export const pointSpace = system(spaceConfig);

/** gap / rowGap / columnGap (not covered by stock styled-system). */
export const pointGap = system({
  gap: sp(['gap']),
  rowGap: sp(['rowGap']),
  columnGap: sp(['columnGap']),
});

/** fontSize / lineHeight / letterSpacing where numbers are points. */
export const pointTypography = system({
  fontSize: {
    property: 'fontSize',
    scale: 'fontSizes',
    transform: pointTransform,
  },
  lineHeight: {
    property: 'lineHeight',
    scale: 'lineHeights',
    transform: pointTransform,
  },
  letterSpacing: {
    property: 'letterSpacing',
    scale: 'letterSpacings',
    transform: pointTransform,
  },
});
