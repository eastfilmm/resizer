import { expect, test, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import JSZip from 'jszip';

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true });

async function add(page: Page, names: string[], color?: string) {
  const files = await page.evaluate(
    ({ names, color }) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      return names.map((name) => {
        ctx.fillStyle = color ?? (name.startsWith('red') ? 'red' : 'blue');
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        return { name, data: canvas.toDataURL().split(',')[1] };
      });
    },
    { names, color },
  );
  const chooser = page.waitForEvent('filechooser');
  await button(page, 'Add photos').click();
  await (
    await chooser
  ).setFiles(
    files.map(({ name, data }) => ({
      name,
      mimeType: 'image/png',
      buffer: Buffer.from(data, 'base64'),
    })),
  );
  await expect(page.getByRole('radio', { name: names[0] }).first()).toBeVisible();
}

async function download(page: Page) {
  const pending = page.waitForEvent('download');
  await button(page, 'Download').click();
  const file = await pending;
  return { name: file.suggestedFilename(), bytes: await readFile(await file.path()) };
}

async function inspect(page: Page, bytes: Buffer) {
  return page.evaluate(async (base64) => {
    const image = new Image();
    image.src = 'data:image/png;base64,' + base64;
    await image.decode();
    const ctx = document.createElement('canvas').getContext('2d')!;
    ctx.drawImage(image, 0, 0);
    const corner = [...ctx.getImageData(0, 0, 1, 1).data];
    ctx.drawImage(image, -image.width / 2, -image.height / 2);
    return {
      width: image.width,
      height: image.height,
      corner,
      center: [...ctx.getImageData(0, 0, 1, 1).data],
    };
  }, bytes.toString('base64'));
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(button(page, 'Layout')).toHaveAttribute('aria-expanded', 'true');
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test('사진 선택, 비율과 배경색 변경, PNG 저장, 초기화', async ({ page }) => {
  await add(page, ['red.png']);
  const ratio = page.getByRole('radio', { name: '4:5' });
  await ratio.click();
  await expect(ratio).toBeChecked();
  await button(page, 'Background').click();
  await page.getByRole('radio', { name: 'Black' }).click();
  await expect(page.getByRole('slider', { name: 'Soft' })).toBeHidden();
  const png = await download(page);
  expect(png.name).toBe('red.png');
  expect(await inspect(page, png.bytes)).toEqual({
    width: 1600,
    height: 2000,
    center: [255, 0, 0, 255],
    corner: [0, 0, 0, 255],
  });
  await button(page, 'Reset').click();
  await expect(button(page, 'Download')).toHaveCount(0);
  await button(page, 'Layout').click();
  await expect(page.getByRole('radio', { name: '1:1' })).toBeChecked();
});

test('프레임 선택 유지, 날짜 편집, 효과 잠금, 패널 닫기', async ({ page, hasTouch }) => {
  const frame = button(page, 'Frame');
  if (hasTouch) await frame.tap();
  else await frame.click();
  const polaroid = button(page, 'Polaroid');
  await polaroid.click();
  await polaroid.click();
  await expect(polaroid).toHaveAttribute('aria-pressed', 'true');
  const date = page.getByRole('textbox', { name: 'Date' });
  await date.fill('2026.12.20');
  await expect(date).toHaveValue('2026.12.20');
  await button(page, '×').click();
  await expect(date).toHaveValue('');
  await expect(button(page, 'Shadow')).toBeDisabled();
  await expect(button(page, 'Glass Blur')).toBeDisabled();
  await button(page, 'Thin').click();
  await expect(date).toBeHidden();
  await page.getByRole('switch', { name: 'Frame' }).press('Space');
  await expect(button(page, 'Shadow')).toBeEnabled();
  await frame.click();
  await expect(frame).toHaveAttribute('aria-expanded', 'false');
  await expect(polaroid).toHaveCount(0);
});

test('드래그 중 배지 표시와 키보드로 효과 켜기', async ({ page }) => {
  const track = page.locator('[data-slot=slider-track]');
  await track.hover();
  const box = (await track.boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height / 2, { steps: 5 });
  const badge = page.locator('output');
  await expect(badge).toHaveCSS('opacity', '1');
  await expect(badge).toHaveText(/^15[0-2]px$/);
  await page.mouse.up();
  await expect(badge).toHaveCSS('opacity', '0');
  for (const [name, label] of [
    ['Glass Blur', 'Tint'],
    ['Shadow', 'Offset'],
  ]) {
    await button(page, name).click();
    const toggle = page.getByRole('switch', { name });
    await expect(toggle).not.toBeChecked();
    const slider = page.getByRole('slider', { name: label });
    const start = Number(await slider.inputValue());
    await slider.press('ArrowRight');
    await expect(slider).toHaveValue(String(start + 1));
    await expect(toggle).toBeChecked();
    await toggle.press('Space');
    await expect(toggle).not.toBeChecked();
  }
});

test('추가 업로드와 썸네일 선택 후 ZIP에 사진 5장이 모두 저장된다', async ({ page }) => {
  await add(page, ['red.png', 'blue.png']);
  await add(page, ['red2.png', 'blue2.png', 'blue3.png']);
  await expect(button(page, 'Add photos')).toHaveCount(0);
  const blue = page.getByRole('radio', { name: 'blue.png' });
  await blue.click();
  await expect(blue).toBeChecked();
  await button(page, 'Layout').click();
  await page.getByRole('radio', { name: '9:16' }).click();
  const file = await download(page);
  expect(file.name).toMatch(/\.zip$/);
  const zip = await JSZip.loadAsync(file.bytes, { checkCRC32: true });
  expect(Object.keys(zip.files).sort()).toEqual([
    'blue.png',
    'blue2.png',
    'blue3.png',
    'red.png',
    'red2.png',
  ]);
  for (const entry of Object.values(zip.files)) {
    const png = await inspect(page, await entry.async('nodebuffer'));
    expect(png).toMatchObject({
      width: 1125,
      height: 2000,
      center: entry.name.startsWith('red') ? [255, 0, 0, 255] : [0, 0, 255, 255],
    });
  }
});

test('같은 이름의 사진을 따로 추가해도 ZIP에 두 장 모두 남는다', async ({ page }) => {
  await add(page, ['photo.png']);
  await add(page, ['photo.png'], 'red');
  await expect(page.getByRole('radio', { name: 'photo.png' })).toHaveCount(2);
  const file = await download(page);
  const zip = await JSZip.loadAsync(file.bytes, { checkCRC32: true });
  expect(Object.keys(zip.files).sort()).toEqual(['photo-2.png', 'photo.png']);
  const first = await inspect(page, await zip.files['photo.png'].async('nodebuffer'));
  const second = await inspect(page, await zip.files['photo-2.png'].async('nodebuffer'));
  expect(first.center).toEqual([0, 0, 255, 255]);
  expect(second.center).toEqual([255, 0, 0, 255]);
});
