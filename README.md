# Casino Lobby

A responsive, category-driven casino lobby built with **React 19.3**, **React Compiler**, **TypeScript**, **Redux Toolkit (RTK Query)**, and **Tailwind CSS**.

## Key Highlights

- **Compiler-First React 19 Architecture:** Written with pure render functions and zero manual `useMemo` or `useCallback` hooks, relying on `babel-plugin-react-compiler` for automatic granular memoization.
- **URL-Synchronized Filtering:** Search queries (`?q=`) and provider filters (`?provider=`) sync with `useSearchParams` for bookmarkable, shareable lobby views.
- **Reusable Horizontal Carousels:** Custom `useHorizontalScroll` hook with `ResizeObserver` boundary detection powering promotional banners, provider rows, and multi-row game carousels.
- **Theme Persistence:** Light and dark mode switching backed by `localStorage` and OS color-scheme detection.

## Tech Stack

- React 19.3 + React Compiler
- TypeScript + Vite
- Redux Toolkit & RTK Query
- React Router
- Tailwind CSS
"# Casino Lobby" 
