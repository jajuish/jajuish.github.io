# figma-make-app

React + Vite project running inside Figma Make, styled with regular CSS.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - CSS entrypoint that imports the project stylesheets
- `src/styles/base.css` - Global tokens, resets, shared layout and utility classes
- `src/components/*.css` - Individual component stylesheets
- `src/sections/*.css` - Individual page section stylesheets
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Plain CSS imported by `src/index.css`
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

Use named CSS classes in JSX and keep component and section rules in their matching CSS files. Import all project stylesheets from `src/index.css`. Keep shared colors, typography, resets and reusable patterns in `src/styles/base.css`.

`src/main.tsx` imports `src/index.css`, so global font imports and stylesheet imports belong there. Keep CSS `@import` statements first.
