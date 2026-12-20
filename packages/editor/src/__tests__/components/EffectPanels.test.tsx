import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'jotai';
import { FocusReveal } from '@resizer/ui';
import { GlassBlurPanel } from '../../components/panels/GlassBlurPanel';
import { ShadowPanel } from '../../components/panels/ShadowPanel';

afterEach(cleanup);

it.each([
  ['Glass Blur', GlassBlurPanel, 'Tint', '31%'],
  ['Shadow', ShadowPanel, 'Offset', '21px'],
] as const)(
  '%s 효과가 꺼져 있어도 조작하면 켜지고 단위가 유지된다',
  async (name, Panel, label, value) => {
    const user = userEvent.setup();
    render(
      <Provider>
        <FocusReveal.Root>
          <Panel />
        </FocusReveal.Root>
      </Provider>,
    );
    const toggle = screen.getByRole('switch', { name });
    const input = screen.getByRole('slider', { name: label });
    expect(toggle).not.toBeChecked();
    input.focus();
    await user.keyboard('{ArrowRight}');
    expect(toggle).toBeChecked();
    expect(screen.getByText(value)).toBeInTheDocument();
    toggle.focus();
    await user.keyboard(' ');
    expect(toggle).not.toBeChecked();
    expect(input).toBeEnabled();
  },
);
