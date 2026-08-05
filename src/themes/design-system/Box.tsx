import type {
  FlexStyle,
  ScrollViewProps,
  TouchableOpacityProps,
  ViewProps,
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
  space,
  type SpaceProps,
} from 'styled-system';

interface CustomScrollViewProps
  extends Omit<ScrollViewProps, 'hitSlop' | 'onBlur' | 'onFocus'> {}
interface CustomViewProps
  extends Omit<ViewProps, 'hitSlop' | 'onBlur' | 'onFocus'> {}
interface CustomTouchableOpacityProps
  extends Omit<TouchableOpacityProps, 'hitSlop' | 'onBlur' | 'onFocus'> {}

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
  columnGap?: FlexStyle['columnGap'];
  rowGap?: FlexStyle['rowGap'];
  gap?: FlexStyle['gap'];
}

const boxOptions = compose(border, color, flexbox, layout, position, space);

const Box = styled.View<BoxProps>(boxOptions);
Box.displayName = 'Box';

export { Box };
export default Box;
