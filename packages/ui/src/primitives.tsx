'use client';

import { Input, InputGroup } from '@ui-sdk/react/input';
import styled from 'styled-components';
import {
  COLOR_PRIMARY,
  COLOR_GRAY_TEXT,
  COLOR_GRAY_BORDER,
  COLOR_GRAY_PLACEHOLDER,
  COLOR_GRAY_BG_DISABLED,
} from './theme';

// Panel Container
export const PanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 20px;
  max-width: 360px;
  width: 100%;
`;

// Row for label + toggle
export const PanelRow = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const PanelLabelWrapper = styled.div`
  text-align: left;
  max-width: 360px;
  width: 100%;
`;
// Label text
export const PanelLabel = styled.span`
  font-size: 0.875rem;
  color: ${COLOR_GRAY_TEXT};
  transition: color 0.2s ease;
`;

// Slider Section Container
export const SliderSection = styled.div`
  display: flex;
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

// Slider Label Row
export const SliderLabelRow = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
`;

// Slider Label
export const SliderLabel = styled.span`
  font-size: 0.875rem;
  color: ${COLOR_GRAY_TEXT};
  transition: color 0.2s ease;
  min-width: 52px;
  flex-shrink: 0;
`;

// Text Input
const Field = styled(Input)`
  width: 100%;
  padding: 12px;
  font-size: 0.775rem;
  border: 1px solid ${COLOR_GRAY_BORDER};
  border-radius: 8px;
  outline: none;
  /* iOS Safari는 자체 입력 필드 렌더링(내부 패딩·최소 높이)을 적용해
     지정한 padding보다 몇 px 더 커진다. 고정 높이 컨테이너 안에서는
     그만큼이 그대로 잘려 나가므로 플랫폼 기본값을 제거한다. */
  -webkit-appearance: none;
  appearance: none;
  transition: border-color 0.2s ease;
  box-sizing: border-box;

  &:focus {
    border-color: ${COLOR_PRIMARY};
  }

  &:disabled {
    opacity: 0.5;
    background-color: ${COLOR_GRAY_BG_DISABLED};
  }

  &::placeholder {
    color: ${COLOR_GRAY_PLACEHOLDER};
  }
`;

export const TextInput = { Root: InputGroup, Field };

export const TitleAndInputWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SlidersWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
