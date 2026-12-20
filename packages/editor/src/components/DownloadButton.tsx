'use client';

import { Button, DownloadIcon } from '@resizer/ui';
import { useCallback } from 'react';
import { useAtomValue } from 'jotai';
import { uploadedImagesAtom, imageSettingsAtom } from '../atoms/imageAtoms';
import { useAspectRatio } from '../hooks/useAspectRatio';
import { renderImageToCanvas, canvasToBlob } from '../utils/renderCanvasImage';
import { usePlatform } from '../platform';

const getPngFileName = (fileName: string, index: number, used: Set<string>) => {
  const trimmedName = fileName.trim();
  const baseName =
    trimmedName.length > 0 ? trimmedName.replace(/\.[^/.]+$/, '') : `image-${index + 1}`;
  const sanitizedName = baseName.replace(/[^a-zA-Z0-9-_]+/g, '-').replace(/^-+|-+$/g, '');
  const stem = sanitizedName || `image-${index + 1}`;
  let name = `${stem}.png`;
  // 원본 확장자나 특수문자가 달라도 PNG 변환 후 이름이 같아질 수 있다.
  for (let suffix = 2; used.has(name.toLowerCase()); suffix++) {
    name = `${stem}-${suffix}.png`;
  }
  used.add(name.toLowerCase());
  return name;
};

const triggerBrowserDownload = (blob: Blob, fileName: string) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = fileName;
  link.href = url;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const DownloadButton = () => {
  const uploadedImages = useAtomValue(uploadedImagesAtom);
  const settings = useAtomValue(imageSettingsAtom);
  const { aspectRatio } = useAspectRatio();
  const platform = usePlatform();

  const handleDownload = useCallback(async () => {
    if (uploadedImages.length === 0) return;

    const rendered = [];
    const usedNames = new Set<string>();
    for (const [index, uploadedImage] of uploadedImages.entries()) {
      const canvas = await renderImageToCanvas(uploadedImage, settings, aspectRatio);
      const fileName = getPngFileName(uploadedImage.fileName, index, usedNames);
      rendered.push({ canvas, fileName });
    }

    // 네이티브 환경(RN WebView / App in Toss): 기기에 바로 저장
    if (platform.isNativeAvailable()) {
      await platform.saveImagesNatively(rendered);
      return;
    }

    // 브라우저 폴백: 한 장은 그대로, 여러 장은 zip
    if (rendered.length === 1) {
      triggerBrowserDownload(await canvasToBlob(rendered[0].canvas), rendered[0].fileName);
      return;
    }

    const { default: JSZip } = await import('jszip');
    const zip = new JSZip();
    for (const item of rendered) {
      zip.file(item.fileName, await canvasToBlob(item.canvas));
    }

    triggerBrowserDownload(
      await zip.generateAsync({ type: 'blob' }),
      `resized-images-${Date.now()}.zip`,
    );
  }, [uploadedImages, settings, aspectRatio, platform]);

  return (
    <Button.IconRoot
      disabled={uploadedImages.length === 0}
      onClick={handleDownload}
      style={{ opacity: 0.9 }}
    >
      <Button.Icon as={DownloadIcon} role="img" aria-label="Download" />
    </Button.IconRoot>
  );
};
