import React from 'react';
import type { TextProps as RNTextProps } from 'react-native';
import styled from '@emotion/native';
import {
  color,
  type ColorProps,
  compose,
  flexbox,
  type FlexboxProps,
  type FontSizeProps,
  layout,
  type LayoutProps,
  position,
  type PositionProps,
  type SpaceProps,
  typography,
  type TypographyProps,
  variant as styledVariant,
} from 'styled-system';
import { pointSpace, pointTypography } from './system';
import { colors } from '../colors';
import { fontStyle } from '../font';

export interface TextProps
  extends ColorProps,
    FlexboxProps,
    FontSizeProps,
    LayoutProps,
    PositionProps,
    SpaceProps,
    RNTextProps,
    TypographyProps {
  color?: string;
  fontFamily?: string;
  fontWeight?: any;
  letterSpacing?: number;
  underline?: boolean;
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
}

const textOptions = compose(
  styledVariant({
    prop: 'variant',
    scale: 'typography',
    variants: {
      base: {},
    },
  }),
  color,
  flexbox,
  layout,
  position,
  typography,
  // Must come after `typography` so fontSize/lineHeight/letterSpacing use points.
  pointTypography,
  pointSpace,
);

const StyledText = styled.Text<TextProps>(textOptions);
StyledText.displayName = 'Text';

const Text = ({
  color: colour = colors.black,
  fontFamily = fontStyle.primary,
  letterSpacing = 0,
  underline = false,
  textTransform = 'none',
  fontWeight = '400',
  ...rest
}: TextProps) => (
  <StyledText
    color={colour}
    fontFamily={fontFamily}
    fontWeight={fontWeight}
    letterSpacing={letterSpacing}
    {...rest}
    // After {...rest} so a caller's `style` is merged, not overridden.
    style={[
      underline ? ({ textDecorationLine: 'underline' } as const) : null,
      textTransform ? ({ textTransform } as const) : null,
      rest.style,
    ]}
  />
);

export { Text };
export default Text;
