# Next.js 16 Application

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app), upgraded to Next.js 16 with React 19.

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4
- **Fonts**: Geist Sans and Geist Mono via `next/font`
- **Testing**: Vitest with React Testing Library

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Available Commands

- `npm run dev` - Start development server at http://localhost:3000
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run all tests with Vitest
- `npm test -- --run` - Run tests once (no watch mode)
- `npm test -- tests/hooks/usePomodoro.test.ts` - Run a single test file

## Project Structure

```
my-app/
├── src/
│   ├── app/                    # Next.js App Router pages and layouts
│   │   ├── layout.tsx          # Root layout component
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/             # Reusable UI components
│   │   └── [feature]/          # Feature-based organization
│   │       ├── Component.tsx   # Component implementation
│   │       └── index.ts        # Barrel export
│   ├── hooks/                  # Custom React hooks
│   │   └── useExample.ts       # Custom hook for stateful logic
│   └── lib/                    # Shared utilities, constants, and types
│       ├── constants.ts        # Application constants
│       ├── types.ts            # TypeScript type definitions
│       └── utils.ts            # Pure utility functions
├── tests/                      # Test files (mirrors src/ structure)
│   ├── components/             # Component tests
│   ├── hooks/                  # Hook tests
│   ├── lib/                    # Utility tests
│   └── setup.ts                # Global test configuration
├── public/                     # Static assets (images, fonts, etc.)
├── .next/                      # Next.js build output (generated)
├── node_modules/               # Dependencies (generated)
├── CLAUDE.md                   # AI assistant guidance
├── eslint.config.mjs           # ESLint configuration
├── next.config.ts              # Next.js configuration
├── package.json                # Project dependencies and scripts
├── postcss.config.mjs          # PostCSS configuration
├── tsconfig.json               # TypeScript configuration
└── vitest.config.ts            # Vitest test configuration
```

## Code Organization

### Components
- Organized by feature in their own folders
- Use barrel exports (`index.ts`) for clean imports
- Co-locate related components together

### Hooks
- Extract stateful logic into custom hooks
- Keep components focused on presentation
- Prefix with `use` (e.g., `usePomodoro`)

### Lib
- **constants.ts**: Application-wide constants
- **types.ts**: Shared TypeScript types and interfaces
- **utils.ts**: Pure utility functions

### Testing
- All tests located in `tests/` folder
- Mirror the `src/` directory structure
- Use Vitest with React Testing Library
- Global setup in `tests/setup.ts`

## Path Aliases

The project uses path aliases for cleaner imports:

- `@/*` maps to `./src/*`

Example:
```typescript
import { usePomodoro } from '@/hooks/usePomodoro';
import { Button } from '@/components/ui';
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.