import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { createStore, Provider } from 'jotai';
import { ImageUploader } from '../../components/ImageUploader';
import { ThumbnailStrip } from '../../components/ThumbnailStrip';
import { selectedImageIdAtom, uploadedImagesAtom } from '../../atoms/imageAtoms';

vi.mock('../../components/thumbnail-strip/useThumbnailRender', () => ({
  useThumbnailRender: () => null,
}));

beforeEach(() => {
  vi.stubGlobal('URL', {
    ...URL,
    createObjectURL: (file: File) => 'blob:' + file.name,
    revokeObjectURL: vi.fn(),
  });
});
afterEach(() => vi.unstubAllGlobals());

// 실제 클릭 대상은 Trigger이고 숨겨진 input에는 파일 선택 결과만 전달된다.
const choose = (input: HTMLInputElement, ...files: File[]) =>
  fireEvent.change(input, { target: { files } });

const photo = (name: string) => new File(['image'], name, { type: 'image/png' });

it('업로드 버튼은 외부 ref와 같은 입력을 열고 기존 사진을 교체한다', async () => {
  const user = userEvent.setup();
  const store = createStore();
  const ref = createRef<HTMLInputElement>();
  render(
    <Provider store={store}>
      <ImageUploader fileInputRef={ref} />
    </Provider>,
  );
  const input = ref.current!;
  const click = vi.fn();
  input.addEventListener('click', click);
  await user.click(screen.getByRole('button', { name: 'Upload' }));
  expect(click).toHaveBeenCalledOnce();
  choose(input, photo('first.png'));
  choose(input, photo('second.png'));
  expect(store.get(uploadedImagesAtom).map((image) => image.fileName)).toEqual(['second.png']);
});

it('추가 업로드 후 썸네일로 사진을 고르고 5장에서 추가 버튼을 뺀다', async () => {
  const user = userEvent.setup();
  const store = createStore();
  const { container } = render(
    <Provider store={store}>
      <ThumbnailStrip />
    </Provider>,
  );
  const input = container.querySelector<HTMLInputElement>('input[type=file]')!;
  choose(input, photo('one.png'));
  choose(input, photo('two.png'));
  const first = screen.getByRole('radio', { name: 'one.png' });
  await user.click(first);
  expect(first).toBeChecked();
  expect(store.get(selectedImageIdAtom)).toBe(store.get(uploadedImagesAtom)[0].id);
  choose(input, ...['three', 'four', 'five'].map(photo));
  expect(screen.getAllByRole('radio')).toHaveLength(5);
  expect(screen.queryByRole('button', { name: 'Add photos' })).toBeNull();
});
