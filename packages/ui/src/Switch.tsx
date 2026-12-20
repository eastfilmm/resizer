'use client';

import { Switch as SwitchRoot, SwitchThumb } from '@ui-sdk/react/switch';
import styled from 'styled-components';
import { COLOR_GRAY_BORDER, COLOR_PRIMARY } from './theme';

const Root = styled(SwitchRoot)`
  position: relative;
  width: 48px;
  height: 24px;
  padding: 0;
  border: 0;
  background-color: ${COLOR_GRAY_BORDER};
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  user-select: none;

  &[data-checked] {
    background-color: ${COLOR_PRIMARY};
  }

  &:active {
    transform: scale(0.95);
  }
`;

const Thumb = styled(SwitchThumb)`
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background-color: white;
  border-radius: 50%;
  transition: transform 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);

  &[data-checked] {
    transform: translateX(24px);
  }
`;

export const Switch = { Root, Thumb };
