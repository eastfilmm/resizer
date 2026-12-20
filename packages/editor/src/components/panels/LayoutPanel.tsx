'use client';

import {
  COLOR_PRIMARY,
  COLOR_PRIMARY_BG,
  COLOR_GRAY_TEXT,
  COLOR_GRAY_BORDER,
  COLOR_GRAY_BG,
  COLOR_GRAY_PLACEHOLDER,
  PanelContainer,
  PanelLabel,
  PanelLabelWrapper,
  SliderSection,
  SliderLabelRow,
  SliderLabel,
  TitleAndInputWrapper,
  FocusReveal,
  RangeSlider,
  SegmentedControl,
  useClickClearedHover,
} from '@resizer/ui';
import styled from 'styled-components';
import { memo, useCallback } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import { paddingAtom } from '../../atoms/imageAtoms';
import type { AspectRatio } from '../../atoms/imageAtoms';
import { SliderBadge } from './SliderBadge';
import { useAspectRatio } from '../../hooks/useAspectRatio';
const AspectRatioOptions = styled(SegmentedControl.Root<AspectRatio>)`
  display: flex;
  gap: 8px;
  width: 100%;
`;

const AspectRatioButton = styled(SegmentedControl.Item)`
  height: 42px;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 16px;
  border: 1px solid ${COLOR_GRAY_BORDER};
  border-radius: 8px;
  background: white;
  color: ${COLOR_GRAY_TEXT};
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  &[data-hovered] {
    background: ${COLOR_GRAY_BG};
    border-color: ${COLOR_PRIMARY};
  }

  &[data-checked] {
    color: ${COLOR_PRIMARY};
    background: ${COLOR_PRIMARY_BG};
    border-color: ${COLOR_PRIMARY};
  }

  &:active {
    transform: scale(0.98);
  }
`;

const RatioIcon = styled.div<{
  $ratio: AspectRatio;
}>`
  width: ${(props) => (props.$ratio === '1:1' ? '20px' : props.$ratio === '4:5' ? '16px' : '11px')};
  height: 20px;
  border: 2px solid ${COLOR_GRAY_PLACEHOLDER};
  [data-checked] & {
    border-color: currentColor;
  }
  border-radius: 3px;
  transition: border-color 0.2s ease;
`;

export const LayoutPanel = memo(() => {
  const padding = useAtomValue(paddingAtom);
  const setPadding = useSetAtom(paddingAtom);
  const { aspectRatio, updateAspectRatio } = useAspectRatio();

  const { hoveredKey, hoverProps, containerProps, clearHover } =
    useClickClearedHover<AspectRatio>();

  const handleAspectRatioChange = useCallback(
    (ratio: AspectRatio) => {
      // 클릭 후 hover 잔상이 남지 않도록 비운다.
      clearHover();

      if (aspectRatio !== ratio) {
        updateAspectRatio(ratio);
      }
    },
    [aspectRatio, updateAspectRatio, clearHover],
  );

  const handlePaddingChange = useCallback((v: number) => setPadding(v), [setPadding]);

  return (
    <PanelContainer>
      {/* Aspect Ratio Section */}
      <TitleAndInputWrapper>
        <PanelLabelWrapper>
          <PanelLabel>Canvas Ratio</PanelLabel>
        </PanelLabelWrapper>
        <AspectRatioOptions
          {...containerProps}
          aria-label="Canvas ratio"
          value={aspectRatio}
          onValueChange={(ratio) => {
            if (ratio) handleAspectRatioChange(ratio);
          }}
        >
          {(['1:1', '4:5', '9:16'] as const).map((ratio) => (
            <AspectRatioButton
              key={ratio}
              value={ratio}
              data-hovered={hoveredKey === ratio ? '' : undefined}
              {...hoverProps(ratio)}
            >
              <RatioIcon $ratio={ratio} />
              {ratio}
            </AspectRatioButton>
          ))}
        </AspectRatioOptions>
      </TitleAndInputWrapper>

      {/* Padding Section */}
      <SliderSection>
        <FocusReveal.Scope>
          <SliderLabelRow>
            <SliderLabel>Padding</SliderLabel>
          </SliderLabelRow>
          <FocusReveal.Trigger>
            <RangeSlider.Root
              min={0}
              max={200}
              value={padding}
              onValueChange={handlePaddingChange}
              thumbAlignment="edge"
            >
              <SliderBadge>{padding}px</SliderBadge>
              <RangeSlider.Control>
                <RangeSlider.Track>
                  <RangeSlider.Indicator />
                  <RangeSlider.Thumb aria-label="Padding" />
                </RangeSlider.Track>
              </RangeSlider.Control>
            </RangeSlider.Root>
          </FocusReveal.Trigger>
        </FocusReveal.Scope>
      </SliderSection>
    </PanelContainer>
  );
});

LayoutPanel.displayName = 'LayoutPanel';
