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
import { glassBlurAtom, blurIntensityAtom, overlayOpacityAtom } from '../../atoms/imageAtoms';
import { SliderBadge } from './SliderBadge';

export const GlassBlurPanel = () => {
  const glassBlur = useAtomValue(glassBlurAtom);
  const setGlassBlur = useSetAtom(glassBlurAtom);
  const blurIntensity = useAtomValue(blurIntensityAtom);
  const setBlurIntensity = useSetAtom(blurIntensityAtom);
  const overlayOpacity = useAtomValue(overlayOpacityAtom);
  const tintPercent = Math.round(overlayOpacity * 100);
  const setOverlayOpacity = useSetAtom(overlayOpacityAtom);

  const handleIntensityChange = useCallback(
    (v: number) => {
      setBlurIntensity(v);
      setGlassBlur(true); // 꺼진 상태에서 움직이면 자동 ON
    },
    [setBlurIntensity, setGlassBlur],
  );

  const handleOpacityChange = useCallback(
    (v: number) => {
      setOverlayOpacity(v / 100);
      setGlassBlur(true);
    },
    [setOverlayOpacity, setGlassBlur],
  );

  return (
    <PanelContainer>
      <PanelRow>
        <PanelLabel>Glass Blur</PanelLabel>
        <Switch.Root aria-label="Glass Blur" checked={glassBlur} onCheckedChange={setGlassBlur}>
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
              value={blurIntensity}
              onValueChange={handleIntensityChange}
              thumbAlignment="edge"
            >
              <SliderBadge>{blurIntensity}%</SliderBadge>
              <RangeSlider.Control>
                <RangeSlider.Track>
                  <RangeSlider.Indicator
                    style={{ backgroundColor: glassBlur ? undefined : COLOR_GRAY_BORDER }}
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
            <SliderLabel>Tint</SliderLabel>
          </SliderLabelRow>
          <FocusReveal.Trigger>
            <RangeSlider.Root
              min={0}
              max={100}
              value={tintPercent}
              onValueChange={handleOpacityChange}
              thumbAlignment="edge"
            >
              <SliderBadge>{tintPercent}%</SliderBadge>
              <RangeSlider.Control>
                <RangeSlider.Track>
                  <RangeSlider.Indicator
                    style={{ backgroundColor: glassBlur ? undefined : COLOR_GRAY_BORDER }}
                  />
                  <RangeSlider.Thumb aria-label="Tint" />
                </RangeSlider.Track>
              </RangeSlider.Control>
            </RangeSlider.Root>
          </FocusReveal.Trigger>
        </FocusReveal.Scope>
      </SliderSection>
    </PanelContainer>
  );
};
