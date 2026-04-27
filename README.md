# Sqills Assignment — Journey Search Filter

A journey search filter panel built with a small, accessible component library using React, TypeScript, and Material UI.

## Getting Started

1. Install dependencies:

```bash
 npm install
```

2. Dev:

```bash
npm run dev
```

3. Visit the local development server at `http://localhost:5174/`.

## Architecture Notes

- **UI vs Logic** — UI components focus purely on layout and rendering. Business logic lives in hooks.
- **Component composition** — `ODFilter` is built entirely from reusable components.

## Project Structure

```
src/
├── components/
│   ├── autocomplete/
│   │   ├── AutocompleteChips.tsx
│   │   ├── AutocompleteDropdown.tsx
│   │   ├── AutocompleteHighlightMatch.tsx
│   │   └── useAutocomplete.tsx
│   ├── Autocomplete.tsx
│   ├── Button.tsx
│   ├── Chip.tsx
│   ├── EmptyState.tsx
│   ├── Switch.tsx
│   └── TextField.tsx
├── data/
│   ├── stations.ts
├── features/
│   ├── odfilter/
│   │   └── useODFilter.ts
│   ├── ODFilter.tsx
│   └── ThemeSwitch.tsx
├── hooks/
│   ├── useDebounce.ts
│   └── useSearch.ts
│   └── useThemeMode.ts
├── layout/
│   └── Header.tsx
├── services/
│   └── stationServices.ts
├── theme/
│   ├── theme.ts
│   └── ThemeProvider.tsx
└── utils/
│   └── stringUtils.ts
```

## Theming

MUI v9's `cssVariables` API with `colorSchemeSelector: "data"`. The palette uses nautical blues and teals, inspired by the ocean (which is something that I miss the most from my city).

Spacing is set to 4px base units for a tighter, more compact filter panel layout.

## Accessibility

- Follows the ARIA combobox pattern — `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`
- Dropdown uses `role="listbox"` with `role="option"` per item and `role="none"` on `<li>` to avoid double announcement
- Visually hidden `aria-live="polite"` region announces result counts and loading state
- Full keyboard support: ↑/↓ navigate, Enter select, Escape close, Backspace removes last chip
- Focus outlines enhanced to 3px via MUI theme override, exceeding WCAG 2.2 minimum

## Design Decisions

- The dropdown opens after a minimum of 3 characters to reduce noise on large datasets.
- The ODFilter emits a normalised payload on submit rather than on every selection change, matching the journey search UX pattern.
- Clear-all is implemented as an optional `clearable` prop on the Autocomplete, rendering an ✕ icon button inside the input.
- `fetchStations` simulates an async API call with a 500ms delay

## Todo / Future Improvements

- **Tests** — unit tests for `useAutocomplete`, `useSearch` and `useODFilter`, and e2e tests for the `ODFilter`
- **Virtualisation** — to only render visible options
- **Grouped options** — group results by `country`
- **Local caching** — cache query results to avoid redundant network calls
- **Mirror toggle** — option to mirror destinations = origins
