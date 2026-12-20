'use client';

import {
  useClickOutside,
  useClickClearedHover,
  LayoutIcon,
  PolaroidIcon,
  BackgroundIcon,
  GlassBlurIcon,
  ShadowIcon,
} from '@resizer/ui';
import { memo, useCallback, useMemo, useRef } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { LayoutPanel } from './panels/LayoutPanel';
import { FramePanel } from './panels/FramePanel';
import { BackgroundPanel } from './panels/BackgroundPanel';
import { GlassBlurPanel } from './panels/GlassBlurPanel';
import { ShadowPanel } from './panels/ShadowPanel';
import { useAtom, useAtomValue } from 'jotai';
import { usePanelTransition } from '../hooks/usePanelTransition';
import {
  activeNavPanelAtom,
  DEFAULT_IMAGE_SETTINGS,
  backgroundColorAtom,
  glassBlurAtom,
  shadowEnabledAtom,
  canvasAspectRatioAtom,
  frameTypeAtom,
  paddingAtom,
} from '../atoms/imageAtoms';
import type { NavPanelType } from '../atoms/imageAtoms';
import {
  Container,
  PanelContainer,
  PanelContentWrapper,
  NavContainer,
  SliderBackground,
  NavButtonsWrapper,
  NavButtonStyled,
  ButtonLabel,
  NavIcon,
  PanelFocus,
  EffectDot,
} from './NavigationBar.styles';
/**
 * 프레임이 켜져 있을 때 쓸 수 있는 패널. 배경색은 어느 프레임에서든 바꿀 수 있다.
 * Glass Blur·Shadow는 프레임을 그리는 렌더러가 적용하지 않으므로 막아 둔다.
 */
function isPanelAllowedInFrameMode(panelId: string, frameType: string): boolean {
  if (frameType === 'none') return true;
  return panelId === 'layout' || panelId === 'frame' || panelId === 'background';
}

type NavItem = {
  id: Exclude<NavPanelType, null>;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'layout', label: 'Layout', icon: LayoutIcon },
  { id: 'background', label: 'Background', icon: BackgroundIcon },
  { id: 'frame', label: 'Frame', icon: PolaroidIcon },
  { id: 'glassblur', label: 'Glass Blur', icon: GlassBlurIcon },
  { id: 'shadow', label: 'Shadow', icon: ShadowIcon },
];

const PanelContent = memo(({ activePanel }: { activePanel: NavPanelType }) => {
  const content = useMemo(() => {
    switch (activePanel) {
      case 'layout':
        return <LayoutPanel />;
      case 'frame':
        return <FramePanel />;
      case 'background':
        return <BackgroundPanel />;
      case 'glassblur':
        return <GlassBlurPanel />;
      case 'shadow':
        return <ShadowPanel />;
      default:
        return null;
    }
  }, [activePanel]);

  return <>{content}</>;
});
PanelContent.displayName = 'PanelContent';

export const NavigationBar = () => {
  const [activePanel, setActivePanel] = useAtom(activeNavPanelAtom);
  const backgroundColor = useAtomValue(backgroundColorAtom);
  const glassBlur = useAtomValue(glassBlurAtom);
  const shadowEnabled = useAtomValue(shadowEnabledAtom);
  const padding = useAtomValue(paddingAtom);
  const aspectRatio = useAtomValue(canvasAspectRatioAtom);
  const frameType = useAtomValue(frameTypeAtom);

  const { hoveredKey, hoverProps, containerProps, clearHover } =
    useClickClearedHover<Exclude<NavPanelType, null>>();

  const containerRef = useRef<HTMLDivElement>(null);
  const { displayedPanel, isContentVisible } = usePanelTransition(activePanel);

  // Memoize active states (when the blue dot should appear)
  const activeStates = useMemo(
    () => ({
      // 기본값(1:1, 여백 80)에서 바꿨을 때만 점을 켠다
      layout:
        aspectRatio !== DEFAULT_IMAGE_SETTINGS.canvasAspectRatio ||
        padding !== DEFAULT_IMAGE_SETTINGS.padding,
      frame: frameType !== 'none',
      background: backgroundColor !== 'white',
      glassblur: glassBlur && isPanelAllowedInFrameMode('glassblur', frameType),
      shadow: shadowEnabled && isPanelAllowedInFrameMode('shadow', frameType),
    }),
    [aspectRatio, backgroundColor, glassBlur, shadowEnabled, padding, frameType],
  );

  const handlePanelChange = useCallback(
    ([id]: NavItem['id'][]) => {
      if (id && !isPanelAllowedInFrameMode(id, frameType)) return;
      clearHover();
      setActivePanel(id ?? null);
    },
    [setActivePanel, frameType, clearHover],
  );

  useClickOutside(
    containerRef,
    useCallback(() => setActivePanel(null), [setActivePanel]),
    activePanel !== null,
  );

  const activeIndex = useMemo(() => {
    if (activePanel === null) return -1;
    return NAV_ITEMS.findIndex((item) => item.id === activePanel);
  }, [activePanel]);

  return (
    <Container ref={containerRef}>
      <PanelFocus>
        <PanelContainer $isOpen={activePanel !== null}>
          <PanelContentWrapper $isVisible={isContentVisible}>
            <PanelContent activePanel={displayedPanel} />
          </PanelContentWrapper>
        </PanelContainer>
      </PanelFocus>

      <NavContainer {...containerProps}>
        <SliderBackground $activeIndex={activeIndex} />
        <NavButtonsWrapper
          aria-label="Editor panels"
          value={activePanel ? [activePanel] : []}
          deselectable
          onValueChange={handlePanelChange}
        >
          {NAV_ITEMS.map((item) => {
            const isClickable = isPanelAllowedInFrameMode(item.id, frameType);
            const isActive = activePanel === item.id;

            return (
              <NavButtonStyled
                key={item.id}
                value={item.id}
                disabled={!isClickable}
                aria-expanded={isActive}
                data-hovered={hoveredKey === item.id ? '' : undefined}
                {...(isClickable ? hoverProps(item.id) : {})}
              >
                <NavIcon as={item.icon} aria-hidden="true" />
                <ButtonLabel>{item.label}</ButtonLabel>
                {activeStates[item.id] && <EffectDot aria-hidden="true" />}
              </NavButtonStyled>
            );
          })}
        </NavButtonsWrapper>
      </NavContainer>
    </Container>
  );
};
