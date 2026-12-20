'use client';

import {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
  SliderValue,
} from '@ui-sdk/react/slider';
import styled from 'styled-components';
import { COLOR_PRIMARY, COLOR_GRAY_BORDER } from './theme';

const Root = styled(Slider<number>)`
  position: relative;
  flex: 1;
  min-width: 0;
`;

const Control = styled(SliderControl)`
  display: flex;
  align-items: center;
  width: 100%;
  height: 20px;
  cursor: pointer;
  touch-action: none;
  transition: opacity 0.15s ease;

  &[data-disabled] {
    cursor: not-allowed;
  }
`;

const Track = styled(SliderTrack)`
  position: relative;
  width: 100%;
  height: 20px;
  border-radius: 4px;
  background: ${COLOR_GRAY_BORDER};
`;

/* 채움: 왼쪽은 트랙과 같은 4px, 핸들 쪽(오른쪽 상하)은 2px */
const Indicator = styled(SliderIndicator)`
  height: 100%;
  border-radius: 4px 2px 2px 4px;
  background: ${COLOR_PRIMARY};

  &[data-disabled] {
    background: ${COLOR_GRAY_BORDER};
  }
`;

/* 핸들: 항상 흰색 막대. 세로 높이는 고정(16px), 가로만 평소 얇고 드래그 중 두꺼워짐 */
const Thumb = styled(SliderThumb)`
  &:has(:focus-visible) {
    outline: 2px solid ${COLOR_PRIMARY};
    outline-offset: 2px;
  }

  width: 4px;
  height: 16px;
  border-radius: 3px;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.12);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition:
    width 0.15s ease,
    border-radius 0.15s ease;
`;

export const RangeSlider = { Root, Control, Track, Indicator, Thumb, Value: SliderValue };
