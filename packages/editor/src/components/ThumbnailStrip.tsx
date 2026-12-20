'use client';

import { FileInput } from '@resizer/ui';
import { useAtom, useAtomValue } from 'jotai';
import { MAX_UPLOADED_IMAGES, selectedImageIdAtom, uploadedImagesAtom } from '../atoms/imageAtoms';
import { useImageUpload } from '../hooks/useImageUpload';
import {
  Container,
  CountLabel,
  HintText,
  MetaRow,
  ThumbnailList,
  ThumbnailGroup,
  AddButton,
} from './thumbnail-strip/ThumbnailStrip.styles';
import { ThumbnailItem } from './thumbnail-strip/ThumbnailItem';

export const ThumbnailStrip = () => {
  const uploadedImages = useAtomValue(uploadedImagesAtom);
  const [selectedImageId, setSelectedImageId] = useAtom(selectedImageIdAtom);
  const activeImageId = selectedImageId ?? uploadedImages[0]?.id ?? null;
  const handleFiles = useImageUpload();
  const showAddButton = uploadedImages.length < MAX_UPLOADED_IMAGES;

  return (
    <Container>
      <MetaRow>
        <CountLabel>{uploadedImages.length} photos selected</CountLabel>
        <HintText>All photos share the same settings</HintText>
      </MetaRow>

      <ThumbnailList>
        {uploadedImages.length > 0 && (
          <ThumbnailGroup
            aria-label="Photos"
            value={activeImageId}
            onValueChange={(id) => {
              if (id) setSelectedImageId(id);
            }}
          >
            {uploadedImages.map((image) => (
              <ThumbnailItem key={image.id} image={image} />
            ))}
          </ThumbnailGroup>
        )}
        {showAddButton && (
          <FileInput.Root
            accept="image/*"
            multiple
            maxFiles={MAX_UPLOADED_IMAGES}
            value={[]}
            onValueChange={handleFiles}
          >
            <AddButton aria-label="Add photos">+</AddButton>
          </FileInput.Root>
        )}
      </ThumbnailList>
    </Container>
  );
};
