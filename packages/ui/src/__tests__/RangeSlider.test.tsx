import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { RangeSlider } from '../RangeSlider';

afterEach(cleanup);

const slider = () => screen.getByRole('slider', { name: 'Padding' });

describe('RangeSlider', () => {
  it.each([false, true])('최솟값에서도 조립한 파트를 유지한다 (disabled=%s)', (disabled) => {
    render(
      <RangeSlider.Root min={10} max={50} step={2} value={10} disabled={disabled}>
        <RangeSlider.Value>10px</RangeSlider.Value>
        <RangeSlider.Control>
          <RangeSlider.Track>
            <RangeSlider.Indicator data-testid="fill" />
            <RangeSlider.Thumb aria-label="Padding" />
          </RangeSlider.Track>
        </RangeSlider.Control>
      </RangeSlider.Root>,
    );

    expect(screen.getByText('10px')).toBeVisible();
    expect(screen.getByTestId('fill')).toBeInTheDocument();
    expect(slider()).toHaveValue('10');
    expect(slider()).toHaveAttribute('min', '10');
    expect(slider()).toHaveAttribute('max', '50');
    expect(slider()).toHaveAttribute('step', '2');
    if (disabled) expect(slider()).toBeDisabled();
    else expect(slider()).toBeEnabled();
  });

  it.each([
    [20, 'ArrowRight', 25],
    [20, 'ArrowLeft', 15],
    [0, 'ArrowLeft', 0],
    [50, 'ArrowRight', 50],
  ] as const)('값과 채움을 생략해도 %i에서 %s를 처리한다', (value, key, next) => {
    const change = vi.fn();
    render(
      <RangeSlider.Root value={value} min={0} max={50} step={5} onValueChange={change}>
        <RangeSlider.Control>
          <RangeSlider.Track>
            <RangeSlider.Thumb aria-label="Padding" />
          </RangeSlider.Track>
        </RangeSlider.Control>
      </RangeSlider.Root>,
    );

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    fireEvent.keyDown(slider(), { key });
    if (value === next) expect(change).not.toHaveBeenCalled();
    else expect(change).toHaveBeenCalledWith(next, expect.anything());
  });
});
