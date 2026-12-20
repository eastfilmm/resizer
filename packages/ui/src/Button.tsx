'use client';

import { Button as Root } from '@ui-sdk/react/button';
import styled from 'styled-components';
import { COLOR_PRIMARY, COLOR_PRIMARY_DARK } from './theme';

const IconRoot = styled(Root)`
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${COLOR_PRIMARY};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  touch-action: manipulation;

  &:hover {
    background-color: ${COLOR_PRIMARY_DARK};
  }
  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    background: transparent;
    cursor: not-allowed;
  }
`;

const Icon = styled.svg`
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
`;

export const Button = { Root, IconRoot, Icon };
