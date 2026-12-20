'use client';

import styled from 'styled-components';
import { Radio } from './controls';
import { COLOR_PRIMARY } from './theme';

const Root = styled(Radio.Root)`
  display: flex;
  width: 100%;
  height: 32px;
  border-radius: 8px;
  overflow: hidden;
`;

const Item = styled(Radio.Item)`
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  border: none;
  cursor: pointer;

  &[data-checked] {
    box-shadow:
      inset 0 0 0 2px ${COLOR_PRIMARY},
      inset 0 0 0 3px white;
  }

  &:first-of-type {
    border-radius: 8px 0 0 8px;
  }
  &:last-of-type {
    border-radius: 0 8px 8px 0;
  }
  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -5px;
  }
`;

export const ColorSwatch = { Root, Item };
