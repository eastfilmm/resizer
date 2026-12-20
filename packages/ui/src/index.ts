// 디자인 시스템 — 도메인(atoms/캔버스)을 모르는 UI 조각만 모은다.
// 도메인이 필요한 패널·NavigationBar 등은 @resizer/editor에 있다.

export * from './theme';
export * from './motion';

// UI SDK 컴파운드 컴포넌트
export * from './controls';
export { Switch } from './Switch';
export { RangeSlider } from './RangeSlider';

// 동작 컴포넌트
export { FocusReveal } from './FocusReveal';
export { Collapsible } from './Collapsible';

// styled 원자
export * from './primitives';
export * from './Button';
export { ColorSwatch } from './ColorSwatch';
export * from './icons';
export * from './Layout';

// 범용 훅
export { useClickClearedHover } from './hooks/useClickClearedHover';
export { useClickOutside } from './hooks/useClickOutside';
export { useIsDesktop } from './hooks/useIsDesktop';
export { useRafThrottle } from './hooks/useRafThrottle';
