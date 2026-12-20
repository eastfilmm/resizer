'use client';

import {
  COLOR_GRAY_BORDER,
  PanelContainer,
  PanelRow,
  PanelLabel,
  Switch,
  SliderSection,
  SliderLabelRow,
  SliderLabel,
  FocusReveal,
  RangeSlider,
} from '@resizer/ui';
import { useCallback } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import { shadowEnabledAtom, shadowIntensityAtom, shadowOffsetAtom } from '../../atoms/imageAtoms';
import { SliderBadge } from './SliderBadge';

export const ShadowPanel = () => {
  const shadowEnabled = useAtomValue(shadowEnabledAtom);
  const setShadowEnabled = useSetAtom(shadowEnabledAtom);
  const shadowIntensity = useAtomValue(shadowIntensityAtom);
  const setShadowIntensity = useSetAtom(shadowIntensityAtom);
  const shadowOffset = useAtomValue(shadowOffsetAtom);
  const setShadowOffset = useSetAtom(shadowOffsetAtom);

  const handleIntensityChange = useCallback(
    (v: number) => {
      setShadowIntensity(v);
      setShadowEnabled(true); // 꺼진 상태에서 움직이면 자동 ON
    },
    [setShadowIntensity, setShadowEnabled],
  );

  const handleOffsetChange = useCallback(
    (v: number) => {
      setShadowOffset(v);
      setShadowEnabled(true);
    },
    [setShadowOffset, setShadowEnabled],
  );

  return (
    <PanelContainer>
      <PanelRow>
        <PanelLabel>Shadow</PanelLabel>
        <Switch.Root aria-label="Shadow" checked={shadowEnabled} onCheckedChange={setShadowEnabled}>
          <Switch.Thumb />
        </Switch.Root>
      </PanelRow>
      <SliderSection>
        <FocusReveal.Scope>
          <SliderLabelRow>
            <SliderLabel>Blur</SliderLabel>
          </SliderLabelRow>
          <FocusReveal.Trigger>
            <RangeSlider.Root
              min={1}
              max={100}
              value={shadowIntensity}
              onValueChange={handleIntensityChange}
              thumbAlignment="edge"
            >
              <SliderBadge>{shadowIntensity}px</SliderBadge>
              <RangeSlider.Control>
                <RangeSlider.Track>
                  <RangeSlider.Indicator
                    style={{ backgroundColor: shadowEnabled ? undefined : COLOR_GRAY_BORDER }}
                  />
                  <RangeSlider.Thumb aria-label="Blur" />
                </RangeSlider.Track>
              </RangeSlider.Control>
            </RangeSlider.Root>
          </FocusReveal.Trigger>
        </FocusReveal.Scope>
      </SliderSection>

      <SliderSection>
        <FocusReveal.Scope>
          <SliderLabelRow>
            <SliderLabel>Offset</SliderLabel>
          </SliderLabelRow>
          <FocusReveal.Trigger>
            <RangeSlider.Root
              min={1}
              max={50}
              value={shadowOffset}
              onValueChange={handleOffsetChange}
              thumbAlignment="edge"
            >
              <SliderBadge>{shadowOffset}px</SliderBadge>
              <RangeSlider.Control>
                <RangeSlider.Track>
                  <RangeSlider.Indicator
                    style={{ backgroundColor: shadowEnabled ? undefined : COLOR_GRAY_BORDER }}
                  />
                  <RangeSlider.Thumb aria-label="Offset" />
                </RangeSlider.Track>
              </RangeSlider.Control>
            </RangeSlider.Root>
          </FocusReveal.Trigger>
        </FocusReveal.Scope>
      </SliderSection>
    </PanelContainer>
  );
};
