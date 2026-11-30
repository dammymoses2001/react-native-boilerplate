import type {
  ScrollViewProps,
  StyleProp,
  TouchableOpacityProps,
  ViewProps,
  ViewStyle,
} from 'react-native';
import styled from '@emotion/native';
import {
  border,
  type BorderProps,
  color,
  type ColorProps,
  compose,
  flexbox,
  type FlexboxProps,
  layout,
  type LayoutProps,
  position,
  type PositionProps,
  type SpaceProps,
} from 'styled-system';
import { pointGap, pointSpace } from './system';

interface CustomScrollViewProps
  extends Omit<ScrollViewProps, 'hitSlop' | 'onBlur' | 'onFocus' | 'style'> {}
interface CustomViewProps
  extends Omit<ViewProps, 'hitSlop' | 'onBlur' | 'onFocus' | 'style'> {}
interface CustomTouchableOpacityProps
  extends Omit<TouchableOpacityProps, 'hitSlop' | 'onBlur' | 'onFocus' | 'style'> {}

type ThemeColorType = string;

interface CommonHandlers {
  onBlur?: (e: any) => void;
  onFocus?: (e: any) => void;
}

export interface BoxProps
  extends BorderProps,
    ColorProps,
    FlexboxProps,
    LayoutProps,
    PositionProps,
    SpaceProps,
    CustomScrollViewProps,
    CustomTouchableOpacityProps,
    CustomViewProps,
    CommonHandlers {
  backgroundColor?: ThemeColorType;
  borderColor?: ThemeColorType;
  borderTopColor?: ThemeColorType;
  borderBottomColor?: ThemeColorType;
  borderLeftColor?: ThemeColorType;
  borderRightColor?: ThemeColorType;
  columnGap?: ViewStyle['columnGap'];
  rowGap?: ViewStyle['rowGap'];
  gap?: ViewStyle['gap'];
  style?: StyleProp<ViewStyle>;
}

const boxOptions = compose(
  border,
  color,
  flexbox,
  layout,
  position,
  pointSpace,
  pointGap,
);

const Box = styled.View<BoxProps>(boxOptions);
Box.displayName = 'Box';

export { Box };
export default Box;
