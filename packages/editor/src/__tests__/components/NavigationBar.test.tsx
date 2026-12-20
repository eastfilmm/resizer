import { expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createStore, Provider } from 'jotai';
import { NavigationBar } from '../../components/NavigationBar';
import { activeNavPanelAtom, canvasAspectRatioAtom, frameTypeAtom } from '../../atoms/imageAtoms';

it('비율은 하나만 선택하고 같은 메뉴를 다시 누르면 패널만 닫는다', async () => {
  const store = createStore();
  const user = userEvent.setup();
  render(
    <Provider store={store}>
      <NavigationBar />
    </Provider>,
  );
  const ratio = screen.getByRole('radio', { name: '4:5' });
  await waitFor(() => expect(ratio).toBeVisible());
  await user.click(ratio);
  expect(store.get(canvasAspectRatioAtom)).toBe('4:5');
  const layout = screen.getByRole('button', { name: 'Layout' });
  await user.click(layout);
  expect(layout).toHaveAttribute('aria-expanded', 'false');
  expect(store.get(activeNavPanelAtom)).toBeNull();
  await user.click(layout);
  expect(screen.getByRole('radio', { name: '4:5' })).toBeChecked();
});

it('프레임을 켜면 효과 메뉴는 잠기고 배경색 메뉴는 계속 열린다', async () => {
  const store = createStore();
  store.set(frameTypeAtom, 'thin');
  const user = userEvent.setup();
  render(
    <Provider store={store}>
      <NavigationBar />
    </Provider>,
  );
  expect(screen.getByRole('button', { name: 'Shadow' })).toHaveAttribute('aria-disabled', 'true');
  expect(screen.getByRole('button', { name: 'Glass Blur' })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
  fireEvent.click(screen.getByRole('button', { name: 'Shadow' }));
  expect(store.get(activeNavPanelAtom)).toBe('layout');
  await user.click(screen.getByRole('button', { name: 'Background' }));
  expect(store.get(activeNavPanelAtom)).toBe('background');
});
