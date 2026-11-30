import React from 'react';
import { StyleSheet } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { Box, Text } from '../src/themes/design-system';
import { pointTransform, toPoints } from '../src/themes/design-system/system';
import { space } from '../src/themes/theme';
import { renderWithTheme } from '../test-utils/renderWithTheme';

const hostStyle = (r: ReactTestRenderer.ReactTestRenderer) =>
  StyleSheet.flatten(
    r.root.findAll(n => typeof n.type === 'string')[0].props.style,
  );

describe('toPoints / pointTransform', () => {
  it('keeps numbers as points', () => {
    expect(toPoints(4)).toBe(4);
    expect(toPoints(4.2)).toBe(4.2);
    expect(toPoints(-8)).toBe(-8);
  });
  it('strips px and parses numeric strings', () => {
    expect(toPoints('4px')).toBe(4);
    expect(toPoints('4.2px')).toBe(4.2);
    expect(toPoints('-4px')).toBe(-4);
    expect(toPoints('12')).toBe(12);
  });
  it('passes percentages and keywords through', () => {
    expect(toPoints('50%')).toBe('50%');
    expect(toPoints('auto')).toBe('auto');
  });
  it('resolves named tokens but never indexes with numbers', () => {
    expect(pointTransform('md', space)).toBe(space.md);
    expect(pointTransform('-sm', space)).toBe(-space.sm);
    expect(pointTransform(4, [0, 4, 8, 16, 32])).toBe(4);
  });
});

describe('Box / Text spacing', () => {
  it('treats integers, decimals and px strings the same (with theme)', async () => {
    expect(hostStyle(await renderWithTheme(<Box p={4} />))).toMatchObject({
      padding: 4,
    });
    expect(hostStyle(await renderWithTheme(<Box p="4px" />))).toMatchObject({
      padding: 4,
    });
    expect(hostStyle(await renderWithTheme(<Box p={4.2} />))).toMatchObject({
      padding: 4.2,
    });
    expect(hostStyle(await renderWithTheme(<Box mx={-4} />))).toMatchObject({
      marginLeft: -4,
      marginRight: -4,
    });
    expect(hostStyle(await renderWithTheme(<Box p="md" />))).toMatchObject({
      padding: space.md,
    });
  });

  it('does not fall back to the default scale without a ThemeProvider', async () => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    await ReactTestRenderer.act(() => {
      r = ReactTestRenderer.create(<Box p={4} m={2} />);
    });
    expect(hostStyle(r)).toMatchObject({ padding: 4, margin: 2 });
  });

  it('supports gap props', async () => {
    expect(
      hostStyle(
        await renderWithTheme(<Box gap={4} rowGap="6px" columnGap={8} />),
      ),
    ).toMatchObject({
      gap: 4,
      rowGap: 6,
      columnGap: 8,
    });
  });

  it('keeps fontSize/lineHeight/letterSpacing as points', async () => {
    const style = hostStyle(
      await renderWithTheme(
        <Text fontSize={4} lineHeight="20px" letterSpacing={1}>
          x
        </Text>,
      ),
    );
    expect(style).toMatchObject({
      fontSize: 4,
      lineHeight: 20,
      letterSpacing: 1,
    });
  });

  it('merges caller style with underline/textTransform', async () => {
    const style = hostStyle(
      await renderWithTheme(
        <Text underline textTransform="uppercase" style={{ opacity: 0.5 }}>
          x
        </Text>,
      ),
    );
    expect(style).toMatchObject({
      textDecorationLine: 'underline',
      textTransform: 'uppercase',
      opacity: 0.5,
    });
  });
});
