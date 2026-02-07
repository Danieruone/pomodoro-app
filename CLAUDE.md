# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server at http://localhost:3000
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run all tests with Vitest
- `npm test -- --run` - Run tests once (no watch)
- `npm test -- tests/hooks/usePomodoro.test.ts` - Run a single test file

## Architecture

This is a Next.js 16 application using the App Router pattern with React 19.

### Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4
- **Fonts**: Geist Sans and Geist Mono via next/font

### Project Structure
- `src/app/` - App Router pages and layouts
- `src/components/` - Reusable UI components (organized by feature)
- `src/hooks/` - Custom React hooks
- `src/lib/` - Shared utilities, constants, and types
- `tests/` - Test files (mirrors src/ structure)
- `public/` - Static assets

### Code Organization Pattern
- **Components**: Feature-based folders with barrel exports (`index.ts`)
- **Hooks**: Extract stateful logic into custom hooks (e.g., `usePomodoro`)
- **Lib**: Constants, types, and pure utility functions

### Path Aliases
- `@/*` maps to `./src/*`

### Testing
- **Framework**: Vitest with React Testing Library
- **Location**: All tests in `tests/` folder, mirroring `src/` structure
- **Setup**: `tests/setup.ts` for global test configuration
