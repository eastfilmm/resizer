'use client';

import { Button, FileInput, UploadIcon } from '@resizer/ui';
import type { RefObject } from 'react';
import { useAtomValue, useSetAtom } from 'jotai';
import {
  activeNavPanelAtom,
  MAX_UPLOADED_IMAGES,
  selectedImageIdAtom,
  uploadedImagesAtom,
  type UploadedImage,
} from '../atoms/imageAtoms';
import { createUploadedImage } from '../utils/imageUtils';
import { usePhotoDates } from '../hooks/usePhotoDates';

interface ImageUploaderProps {
  fileInputRef: RefObject<HTMLInputElement | null>;
}

export const ImageUploader = ({ fileInputRef }: ImageUploaderProps) => {
  const uploadedImages = useAtomValue(uploadedImagesAtom);
  const setUploadedImages = useSetAtom(uploadedImagesAtom);
  const setSelectedImageId = useSetAtom(selectedImageIdAtom);
  const setActivePanel = useSetAtom(activeNavPanelAtom);
  const readPhotoDates = usePhotoDates();

  const handleImageSelect = (files: File[]) => {
    const nextImages: UploadedImage[] = files.map(createUploadedImage);

    uploadedImages.forEach((image) => URL.revokeObjectURL(image.objectUrl));
    setUploadedImages(nextImages);
    setSelectedImageId(nextImages[0]?.id ?? null);
    readPhotoDates(nextImages, files);
    if (nextImages.length > 0) setActivePanel('layout');
  };

  return (
    <FileInput.Root
      accept="image/*"
      multiple
      maxFiles={MAX_UPLOADED_IMAGES}
      value={[]}
      onValueChange={handleImageSelect}
      ref={(root) => {
        // 기존 외부 파일 선택기 ref를 SDK가 생성한 네이티브 입력에 연결한다.
        fileInputRef.current = root?.querySelector<HTMLInputElement>('input[type="file"]') ?? null;
      }}
    >
      <FileInput.Trigger render={<Button.IconRoot />}>
        <Button.Icon as={UploadIcon} role="img" aria-label="Upload" />
      </FileInput.Trigger>
    </FileInput.Root>
  );
};
