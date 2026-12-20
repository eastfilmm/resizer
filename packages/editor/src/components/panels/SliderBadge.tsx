'use client';

import styled from 'styled-components';
import { COLOR_PRIMARY, RangeSlider } from '@resizer/ui';

export const SliderBadge = styled(RangeSlider.Value)`
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  padding: 2px 8px;
  border-radius: 6px;
  background: ${COLOR_PRIMARY};
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;

  /* 실제 슬라이딩(FocusReveal 이동 신호) 중에만 노출 */
  [data-focus-active-trigger] & {
    opacity: 1;
  }
`;
