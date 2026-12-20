import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Collapsible } from '../Collapsible';

const view = (open: boolean) => (
  <Collapsible.Root open={open}>
    <span>always visible</span>
    <Collapsible.Panel keepMounted inert={!open} data-testid="panel">
      <Collapsible.Content>
        <input aria-label="date" defaultValue="2025" />
      </Collapsible.Content>
    </Collapsible.Panel>
  </Collapsible.Root>
);

describe('Collapsible', () => {
  it('처음부터 펼친 패널은 바깥으로 나온 배지를 자르지 않는다', () => {
    render(view(true));
    expect(screen.getByTestId('panel')).toHaveStyle({ overflow: 'visible' });
    expect(screen.getByRole('textbox')).toBeVisible();
  });

  it('닫아도 패널 바깥에 조립한 요소는 보인다', () => {
    render(view(false));
    expect(screen.getByText('always visible')).toBeVisible();
    expect(screen.getByTestId('panel')).toHaveAttribute('inert');
    expect(screen.getByTestId('panel')).toHaveStyle({ overflow: 'hidden' });
  });

  it('keepMounted로 조립하면 다시 열 때 기존 입력을 유지한다', () => {
    const { rerender } = render(view(true));
    const field = screen.getByRole('textbox');
    fireEvent.change(field, { target: { value: '2026' } });
    rerender(view(false));
    expect(field).toBeInTheDocument();
    expect(screen.getByTestId('panel')).toHaveAttribute('data-closed');
    rerender(view(true));
    expect(screen.getByRole('textbox')).toBe(field);
    expect(field).toHaveValue('2026');
    expect(screen.getByTestId('panel')).not.toHaveAttribute('inert');
  });

  it('조립하지 않은 트리거나 내용 래퍼를 만들지 않는다', () => {
    render(
      <Collapsible.Root defaultOpen>
        <Collapsible.Panel data-testid="panel">
          <span>child</span>
        </Collapsible.Panel>
      </Collapsible.Root>,
    );
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText('child').parentElement).toBe(screen.getByTestId('panel'));
  });
});
