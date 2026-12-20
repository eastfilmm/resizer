# @resizer/ui

`apps/web`과 `apps/ait`가 공유하는 디자인 시스템.

## 원칙

- **도메인을 모른다.** jotai atoms나 캔버스 개념이 들어오면 안 된다.
  도메인이 필요한 패널·NavigationBar·ImageCanvas는 `@resizer/editor`에 둔다.
- **UI SDK의 파트를 사용처에서 조립한다.** SDK는 이 패키지에서만 가져오고,
  각 파트에 공통 스타일을 입힌다. Root에 표시용 props를 추가하거나
  자식 파트를 자동으로 삽입·제거하지 않는다. 조건부 렌더링과 값 단위는 사용처에서 정한다.
- `@resizer/canvas`와 같이 **빌드 산출물 없이 TS 소스를 그대로 노출**한다.
  Next는 `transpilePackages`에, Vite는 기본 동작으로 처리된다.

## 구성

| 파일 | 내용 |
|---|---|
| `theme.ts` | 색상 토큰 |
| `RangeSlider.tsx` | UI SDK 슬라이더 (Root, Value, Control, Track, Indicator, Thumb) |
| `Switch.tsx` | UI SDK 스위치 (Root, Thumb) |
| `FocusReveal.tsx` | 드래그 상태만 노출한다. 주변 요소의 표시 방식은 에디터의 PanelFocus가 정한다. |
| `controls.ts` | FileInput, Radio, SegmentedControl, ToggleGroup |
| `ColorSwatch.tsx` | 색상 선택용 Radio (Root, Item) |
| `Collapsible.tsx` | Root, Trigger, Panel, Content |
| `primitives.tsx` | TextInput (Root, Field)과 패널 스타일 (PanelContainer, SliderLabel…) |
| `Button.tsx` / `Layout.tsx` | Button (Root, IconRoot, Icon)과 레이아웃 |
| `hooks/` | 범용 훅 (useClickOutside, useIsDesktop, useRafThrottle) |

## 조립 예시

```tsx
<RangeSlider.Root value={padding} onValueChange={setPadding} max={200}>
  <RangeSlider.Value>{padding}px</RangeSlider.Value>
  <RangeSlider.Control>
    <RangeSlider.Track>
      <RangeSlider.Indicator />
      <RangeSlider.Thumb aria-label="Padding" />
    </RangeSlider.Track>
  </RangeSlider.Control>
</RangeSlider.Root>
```

값 표시가 필요 없으면 사용처에서 `RangeSlider.Value`를 생략한다.
접히는 영역은 사용처가 `Collapsible.Panel`로 명시하고 입력을 보존하려면 `keepMounted`를 지정한다.
네비게이션과 프레임 선택은 각각 `ToggleGroup.Root`의 `deselectable`을 켜고 끈다.
