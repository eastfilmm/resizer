'use client';

import {
  Collapsible,
  ColorSwatch,
  FocusReveal,
  PanelContainer,
  PanelLabel,
  PanelLabelWrapper,
  RangeSlider,
  SliderLabel,
  SliderLabelRow,
  SliderSection,
  SlidersWrapper,
  COLOR_GRAY_BORDER,
} from '@resizer/ui';
import { BACKGROUND_COLOR_FILL, isSoftenable } from '@resizer/canvas';
import { useAtom } from 'jotai';
import {
  backgroundColorAtom,
  backgroundSoftnessAtom,
  type BackgroundColor,
} from '../../atoms/imageAtoms';
import { SliderBadge } from './SliderBadge';

// 무지개 순서 + 흰·검
const PALETTE: { color: BackgroundColor; label: string }[] = [
  { color: 'red', label: 'Red' },
  { color: 'orange', label: 'Orange' },
  { color: 'yellow', label: 'Yellow' },
  { color: 'green', label: 'Green' },
  { color: 'blue', label: 'Blue' },
  { color: 'indigo', label: 'Indigo' },
  { color: 'violet', label: 'Violet' },
  { color: 'white', label: 'White' },
  { color: 'black', label: 'Black' },
];

/**
 * 색 띠 + Soft 슬라이더. Soft는 캔버스 배경에만 적용한다 — 결과가 바로 보이므로
 * 띠는 원색으로 둔다. 띠까지 따라 바꾸면 드래그마다 칸 9개를 다시 칠하게 된다.
 * 검정은 Soft 대상이 아니라서 고르면 Soft 줄을 접는다(값은 기억해 둔다).
 */
export const BackgroundPanel = () => {
  const [backgroundColor, setBackgroundColor] = useAtom(backgroundColorAtom);
  const showSoftness = isSoftenable(backgroundColor);
  const [softness, setSoftness] = useAtom(backgroundSoftnessAtom);

  return (
    // 간격은 컨테이너 gap이 아니라 SlidersWrapper와 Collapsible이 갖는다.
    // gap을 두면 Soft가 접혀도 그 몫의 빈칸이 남는다.
    <PanelContainer style={{ gap: 0 }}>
      <SlidersWrapper>
        <PanelLabelWrapper>
          <PanelLabel>Background Color</PanelLabel>
        </PanelLabelWrapper>

        {/* Soft 줄과 같은 구조라 라벨 폭·조작부 시작선이 맞는다 */}
        <SliderSection>
          <SliderLabelRow>
            <SliderLabel>Palette</SliderLabel>
          </SliderLabelRow>
          <ColorSwatch.Root
            aria-label="Background color"
            value={backgroundColor}
            onValueChange={(next) => {
              const option = PALETTE.find(({ color }) => color === next);
              if (option) setBackgroundColor(option.color);
            }}
          >
            {PALETTE.map(({ color, label }) => (
              <ColorSwatch.Item
                key={color}
                value={color}
                aria-label={label}
                style={{
                  backgroundColor: BACKGROUND_COLOR_FILL[color],
                  border: color === 'white' ? `1px solid ${COLOR_GRAY_BORDER}` : undefined,
                }}
              />
            ))}
          </ColorSwatch.Root>
        </SliderSection>
      </SlidersWrapper>

      <Collapsible.Root open={showSoftness} style={{ width: '100%' }}>
        <Collapsible.Panel keepMounted inert={!showSoftness}>
          <Collapsible.Content>
            <SliderSection>
              <FocusReveal.Scope>
                <SliderLabelRow>
                  <SliderLabel>Soft</SliderLabel>
                </SliderLabelRow>
                <FocusReveal.Trigger>
                  <RangeSlider.Root
                    min={0}
                    max={100}
                    value={softness}
                    onValueChange={setSoftness}
                    thumbAlignment="edge"
                  >
                    <SliderBadge>{softness}%</SliderBadge>
                    <RangeSlider.Control>
                      <RangeSlider.Track>
                        <RangeSlider.Indicator />
                        <RangeSlider.Thumb aria-label="Soft" />
                      </RangeSlider.Track>
                    </RangeSlider.Control>
                  </RangeSlider.Root>
                </FocusReveal.Trigger>
              </FocusReveal.Scope>
            </SliderSection>
          </Collapsible.Content>
        </Collapsible.Panel>
      </Collapsible.Root>
    </PanelContainer>
  );
};
