'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import styled from 'styled-components';

/** 드래그 여부를 data-active와 data-focus-active-trigger로 노출한다.
 * 주변 요소의 표시 방식은 이 상태를 구독하는 사용처가 정한다.
 */
interface FocusRevealContextValue {
  active: boolean;
  activate: () => void;
  deactivate: () => void;
}

const FocusRevealContext = createContext<FocusRevealContextValue | null>(null);

const useFocusRevealContext = (): FocusRevealContextValue => {
  const ctx = useContext(FocusRevealContext);
  if (!ctx) {
    throw new Error('FocusReveal.Trigger는 FocusReveal.Root 안에서만 사용할 수 있어요.');
  }
  return ctx;
};

interface RootProps {
  children: ReactNode;
  /** false면 드래그 상태를 활성화하지 않는다. */
  enabled?: boolean;
  className?: string;
}

const Root = ({ children, enabled = true, className }: RootProps) => {
  const [active, setActive] = useState(false);
  const activate = useCallback(() => {
    if (enabled) setActive(true);
  }, [enabled]);
  const deactivate = useCallback(() => setActive(false), []);

  // enabled가 꺼지면 활성 상태를 해제한다.
  // effect에서 setState를 부르면 한 프레임 늦게 반영되며 연쇄 렌더가 생기므로,
  // prop이 바뀐 렌더에서 직접 조정한다(usePanelTransition과 같은 패턴).
  const [prevEnabled, setPrevEnabled] = useState(enabled);
  if (prevEnabled !== enabled) {
    setPrevEnabled(enabled);
    if (!enabled) setActive(false);
  }

  return (
    <FocusRevealContext.Provider value={{ active, activate, deactivate }}>
      <RootBox className={className} data-focus-root="" data-active={active ? '' : undefined}>
        {children}
      </RootBox>
    </FocusRevealContext.Provider>
  );
};

const RootBox = styled.div`
  display: contents;
`;

interface TriggerProps {
  children: ReactNode;
  className?: string;
}

const Trigger = ({ children, className }: TriggerProps) => {
  const { active, activate, deactivate } = useFocusRevealContext();
  const [pressed, setPressed] = useState(false);
  const endRef = useRef<(() => void) | null>(null);

  // 단순 탭/클릭과 슬라이딩을 구분: 일정 거리 이상 이동해야 활성화
  const DRAG_THRESHOLD = 4; // px

  const handlePointerDown = useCallback(
    (e: ReactPointerEvent) => {
      // 비활성(disabled) 컨트롤은 트리거하지 않음 (기능 off 상태)
      // 네이티브 input[disabled]와 UI SDK의 [data-disabled] 모두 대응
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-disabled], :disabled')) return;

      const startX = e.clientX;
      const startY = e.clientY;
      let activated = false;

      const onMove = (ev: PointerEvent) => {
        if (activated) return;
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > DRAG_THRESHOLD) {
          activated = true;
          setPressed(true);
          activate();
        }
      };
      const end = () => {
        if (activated) {
          setPressed(false);
          deactivate();
        }
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        endRef.current = null;
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
      endRef.current = end;
    },
    [activate, deactivate],
  );

  // 언마운트 시 리스너 정리
  useEffect(() => () => endRef.current?.(), []);

  return (
    <TriggerBox
      className={className}
      data-focus-trigger=""
      data-focus-active-trigger={active && pressed ? '' : undefined}
      onPointerDown={handlePointerDown}
    >
      {children}
    </TriggerBox>
  );
};

// 레이아웃에 영향을 주지 않도록 박스를 생성하지 않음 (이벤트는 버블링으로 수신)
const TriggerBox = styled.div`
  display: contents;
`;

interface ScopeProps {
  children: ReactNode;
  className?: string;
}

// 사용처에서 조작 대상과 주변 요소를 함께 묶을 때 쓰는 표시점.
const Scope = ({ children, className }: ScopeProps) => (
  <ScopeBox className={className} data-focus-scope="">
    {children}
  </ScopeBox>
);

const ScopeBox = styled.div`
  display: contents;
`;

export const FocusReveal = {
  Root,
  Trigger,
  Scope,
};
