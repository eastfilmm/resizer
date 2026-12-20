'use client';

import { Button, RefreshIcon } from '@resizer/ui';
import styled from 'styled-components';
import type { RefObject } from 'react';
import { useAtomValue } from 'jotai';
import { canResetAtom } from '../atoms/imageAtoms';
import { useResetState } from '../hooks/useResetState';
interface ResetButtonProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
}

export const ResetButton = ({ canvasRef }: ResetButtonProps) => {
  const canReset = useAtomValue(canResetAtom);
  const resetState = useResetState({ canvasRef });

  return (
    <ResetAction disabled={!canReset} onClick={resetState} style={{ opacity: 0.9 }}>
      <Button.Icon as={RefreshIcon} role="img" aria-label="Reset" />
    </ResetAction>
  );
};

const ResetAction = styled(Button.IconRoot)`
  &:enabled {
    background-color: #dc3545;
  }
  &:enabled:hover {
    background-color: #c82333;
  }
`;
