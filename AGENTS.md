# AGENTS.md - invoiceApp (MTD Fork)

## Build & Development Commands

```bash
# Start development server
npx expo start

# Type checking (run after changes)
npx tsc --noEmit

# Run all tests
npm test

# Run single test file
npm test -- __tests__/utils/mtdDates.test.ts

# Generate database migrations (after schema changes)
npx drizzle-kit generate

# Prebuild for native modules (ML Kit scanner requires this)
npx expo prebuild
```

## Tech Stack (No New Packages)

- **Framework**: Expo SDK 51, React Native 0.74, expo-router v3
- **Language**: TypeScript (strict mode)
- **Database**: Drizzle ORM v0.33 + expo-sqlite v14
- **Styling**: NativeWind v4 / Tailwind CSS v3 (dark mode via ThemeContext)
- **Forms**: React Hook Form v7 + Zod v3 + @hookform/resolvers
- **Testing**: jest-expo, @testing-library/react-native
- **Utilities**: date-fns v4, react-native-uuid (via utils/generateUuid.ts)

## Project Structure

```
├── app/                    # expo-router pages
│   ├── (tabs)/            # Bottom tab screens
│   └── (stack)/           # Modal/stack screens
├── components/            # Reusable UI components
├── context/               # React contexts (InvoiceContext, ThemeContext)
├── db/                    # Database layer
│   ├── schema.ts          # Drizzle table definitions
│   ├── config.ts          # DB export
│   ├── queries.ts         # Query builders
│   └── *Operations.ts     # CRUD operations per domain
├── hooks/                 # Custom React hooks (data fetching, actions)
├── utils/                 # Pure utility functions
├── types/                 # TypeScript type definitions
├── templates/             # PDF/email HTML templates
└── drizzle/               # Generated migrations
```

## Architecture Patterns

### Data Flow
```
Screen → Hook → DB Operations → Drizzle → SQLite
         ↓
    ThemeContext (colors)
```

### Hooks Pattern
- Screens NEVER call DB operations directly
- Use custom hooks that wrap DB calls and manage loading/error state
- Hook naming: `use[Domain]Data.ts`, `use[Domain]Transaction.ts`
- Return shape: `{ data, isLoading, error, refresh() }`

### DB Operations Pattern
- One operations file per domain: `invoiceOperations.ts`, `mtdOperations.ts`
- Import `db` from `db/config.ts` only
- Use `db.select().from().where()` pattern
- Export async functions returning Promise

### UUID Generation
```typescript
// Always import from utils/generateUuid.ts
import { generateUuid } from '../utils/generateUuid';
const id = generateUuid();
```

### Theme Colors
```typescript
// Always consume ThemeContext, never hardcode
import { useTheme } from '../context/ThemeContext';
const { colors } = useTheme();
// Use colors.text, colors.background, colors.primary, etc.
```

## Code Style Guidelines

### Imports
- Group: React/React Native → expo-router → third-party → local
- Use relative paths for local imports
- No barrel exports (import directly from file)

### TypeScript
- Strict mode enabled - no `any` types
- Export interfaces/types from dedicated type files
- MTD types go in `types/mtd.ts`, not `types/index.ts`
- Use `as const` for literal arrays

### Naming Conventions
- Files: camelCase for hooks/utils, PascalCase for components/screens
- DB tables: camelCase (e.g., `mtdTransactions`, not `mtd_transactions`)
- DB columns: camelCase (Drizzle converts to snake_case in SQL)
- Constants: UPPER_SNAKE_CASE for arrays/records

### NativeWind Styling
- Use Tailwind classes, not StyleSheet.create
- Dark mode: use `dark:` variant prefix
- Colors must come from ThemeContext tokens
- Spacing: use existing increments only (no new values)
- Border radius: consistent across app (use existing values)

### Forms
- react-hook-form with Zod resolver for validation
- Validate on submit, show errors inline below fields
- Use controlled components with Controller

### Error Handling
- DB operations throw - catch in hooks
- Hooks return `error: string | null` state
- User-facing errors: use Alert.alert()
- Never log sensitive data

### Testing
- Test file location: `__tests__/[domain]/[module].test.ts`
- Mock expo-sqlite using same pattern as existing tests
- Use @testing-library/react-native for component tests
- Test pure utilities directly, mock DB for hooks

## MTD Module Specifics

### New Files Created
- `types/mtd.ts` - MTD type definitions
- `utils/mtdCategories.ts` - HMRC category labels/constants
- `utils/mtdDates.ts` - UK tax year/quarter calculations
- `utils/mtdTaxCalc.ts` - Tax estimation (2025-26 rates)
- `db/mtdOperations.ts` - MTD database operations
- `hooks/useMtdData.ts`, `useMtdTransaction.ts`, `useMtdDeadlines.ts`
- `app/(stack)/mtdDeadlines.tsx`, `mtdQuarterlySummary.tsx`, `mtdAnnualEstimate.tsx`, `addMtdTransaction.tsx`
- `components/MtdDashboardWidget.tsx`

### Modified Files
- `db/schema.ts` - appended 3 new tables
- `app/_layout.tsx` - registered 4 new stack screens
- `app/(tabs)/home.tsx` - added MtdDashboardWidget
- `app/(tabs)/budget.tsx` - added MTD nav link

### Tax Year Reference
- UK tax year: 6 April → 5 April
- Q1: 6 Apr–5 Jul (deadline 7 Aug)
- Q2: 6 Jul–5 Oct (deadline 7 Nov)
- Q3: 6 Oct–5 Jan (deadline 7 Feb)
- Q4: 6 Jan–5 Apr (deadline 7 May)
- Final declaration: 31 January

## Visual Identity Guidelines

### Invoice Module
- Accent: deep blue-grey/slate
- Cards: left border accent stripe (3-4px)
- Status badges: pill-shaped, accent ramp colors
- Typography: uppercase tracked section labels, tabular-nums

### MTD Module
- Accent: rich indigo/teal (distinct from invoice)
- Summary card: full-bleed accent background
- Urgency system: red (overdue) → orange (urgent) → yellow (soon) → green (ok)
- Cards: left border color indicates section type

## Verification Checklist

After implementing changes:
1. `npx tsc --noEmit` passes with zero errors
2. `npm test` passes all tests
3. App starts without crashes: `npx expo start`
4. All new screens reachable from MtdDashboardWidget
5. Light/dark theme toggle works on all screens
6. Zero-value rows dimmed in quarterly summary
