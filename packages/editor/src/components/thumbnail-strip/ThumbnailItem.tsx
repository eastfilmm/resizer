'use client';

import { memo } from 'react';
import type { UploadedImage } from '../../atoms/imageAtoms';
import { ThumbnailButton, ThumbnailCanvas } from './ThumbnailStrip.styles';
import { useThumbnailRender } from './useThumbnailRender';

interface ThumbnailItemProps {
  image: UploadedImage;
}

export const ThumbnailItem = memo(({ image }: ThumbnailItemProps) => {
  const canvasRef = useThumbnailRender({
    objectUrl: image.objectUrl,
    photoDate: image.photoDate,
  });

  return (
    <ThumbnailButton value={image.id} aria-label={image.fileName} title={image.fileName}>
      <ThumbnailCanvas ref={canvasRef} />
    </ThumbnailButton>
  );
});

ThumbnailItem.displayName = 'ThumbnailItem';
