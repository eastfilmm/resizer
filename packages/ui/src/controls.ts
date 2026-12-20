'use client';

import {
  FileInput as FileInputRoot,
  FileInputTrigger,
  FileInputDropzone,
} from '@ui-sdk/react/file-input';
import { Radio as RadioItem, RadioGroup } from '@ui-sdk/react/radio';
import {
  SegmentedControl as Segments,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control';
import { Toggle as ToggleItem, ToggleGroup as ToggleGroupRoot } from '@ui-sdk/react/toggle';

export const FileInput = {
  Root: FileInputRoot,
  Trigger: FileInputTrigger,
  Dropzone: FileInputDropzone,
};
export const Radio = { Root: RadioGroup, Item: RadioItem };
export const SegmentedControl = { Root: Segments, Item: SegmentedControlItem };
export const ToggleGroup = { Root: ToggleGroupRoot, Item: ToggleItem };
