'use client';

import {
  Collapsible as Root,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@ui-sdk/react/collapsible';
import styled from 'styled-components';
import { PANEL_EASING, PANEL_HEIGHT_MS } from './motion';

// 전환 중에만 잘라내고, 펼쳐지면 슬라이더 위로 값 배지가 나올 수 있게 한다.
const Panel = styled(CollapsiblePanel)`
  height: var(--collapsible-panel-height, auto);
  overflow: visible;
  transition:
    height ${PANEL_HEIGHT_MS}ms ${PANEL_EASING},
    opacity ${PANEL_HEIGHT_MS}ms ${PANEL_EASING},
    overflow 0s ${PANEL_HEIGHT_MS}ms;
  transition-behavior: allow-discrete;

  &[data-starting-style],
  &[data-closed] {
    height: 0;
    opacity: 0;
    overflow: hidden;
    transition-delay: 0s;
  }
`;

const Content = styled.div`
  padding-top: 16px;
`;

export const Collapsible = { Root, Trigger: CollapsibleTrigger, Panel, Content };
