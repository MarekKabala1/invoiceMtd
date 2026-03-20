# MTD for Income Tax — Integration Planning Document
### STYLE & VISUAL IDENTITY PASS — MTD and Invoice modules

The goal is to give the MTD and Invoice sections each a distinct visual identity
while still feeling like they belong to the same app. Right now everything looks
identical. After this pass, a user should be able to glance at a screen and
instantly know whether they are in the Invoice section or the MTD/Tax section —
different colour language, different card personality, different typographic
rhythm — but sharing the same underlying spacing scale, border radius convention,
and dark mode system.

### Before writing anything, read these files in full:
components/BaseCard.tsx
utils/theme.ts
context/ThemeContext.tsx
global.css
tailwind.config.ts
templates/invoiceTemplate.ts
templates/estimateTemplate.ts
app/(tabs)/home.tsx
app/(tabs)/invoices.tsx
app/(tabs)/budget.tsx
app/(stack)/createInvoice.tsx
app/(stack)/createEstimate.tsx
app/(stack)/addTransaction.tsx
components/TransactionForm.tsx
components/ThemeToggle.tsx

### After reading, document for yourself:
- The current dominant accent colour across all screens
- The border radius values in use (how rounded are cards and inputs)
- The shadow/elevation pattern (do cards have shadows or flat borders)
- The font size scale (what sizes are used for headings, labels, values, helpers)
- The font weight convention (which weights appear and in which contexts)
- The spacing increments used for screen padding, section gaps, row padding
- How dark mode colours are currently applied (tokens vs raw classes)
- Whether any screen currently has a strong visual identity or if everything
  shares the same neutral palette

---

## INVOICE MODULE — Visual Identity

The invoice module should feel professional, document-like, and clean.
Think: a well-designed accounting tool. Sharp, trustworthy, authoritative.

1. ACCENT COLOUR
   Assign the Invoice module a dedicated primary accent — a deep blue-grey or
   slate tone works well for a professional invoicing tool. Apply this accent to:
   - Active tab indicators and header elements in invoices.tsx
   - The primary action button in createInvoice.tsx and createEstimate.tsx
   - Invoice status badges (paid, unpaid, overdue) — use distinct shades of the
     accent ramp rather than unrelated colours
   - Section headings and totals rows inside invoice and estimate forms
   - The send/share/PDF action buttons

2. CARD STYLE
   Invoice cards in the list (invoices.tsx) should feel like physical documents.
   Consider: a left border accent stripe (3–4px, accent colour, full card height)
   instead of a full border on all sides. This gives each invoice a ledger-line
   feel. The card background should be the surface token, not plain white, so it
   adapts to dark mode. Keep corners subtly rounded (not pill-shaped).

3. TYPOGRAPHY
   Inside createInvoice.tsx and createEstimate.tsx:
   - Section labels (Client Details, Line Items, Payment Terms) should be
     uppercase, tracked wide (letter-spacing), small size, muted colour — like
     a form section divider in a professional document
   - Line item rows should use tabular-nums for all number columns so amounts
     align vertically regardless of digit count
   - The invoice total (subtotal, tax, grand total) should use a noticeably
     larger font size than the line items — create a clear visual hierarchy
     between line detail and summary

4. STATUS BADGES
   Invoice statuses (Paid, Unpaid, Overdue, Draft, Sent) need visually distinct
   badges. Do not use the same green/red/yellow as the MTD urgency system.
   Use the accent ramp: a dark filled badge for Paid, an outlined badge for
   Sent, a muted background for Draft, and a strong high-contrast badge for
   Overdue. The badge shapes should be pill (fully rounded) to contrast with
   the square-edged card.

5. ESTIMATE DISTINCTION
   Estimates should feel slightly lighter/softer than invoices — they are
   provisional documents. Reduce the left border accent stripe opacity to ~60%
   on estimate cards. Use italic style on the status badge text for estimates.
   The createEstimate.tsx primary button should use a secondary variant of the
   accent colour rather than the full accent, reinforcing that an estimate is
   not yet a final document.

6. PDF TEMPLATE ALIGNMENT
   The visual identity applied in the screens should carry through into the
   invoice and estimate PDF templates. Check templates/invoiceTemplate.ts and
   templates/estimateTemplate.ts. Update the header colour, accent line, and
   font weight choices in the HTML template strings to match the new screen
   identity. The PDF should look like it came from the same product as the screen.

---

## MTD / TAX MODULE — Visual Identity

The MTD module should feel analytical, governmental, and number-forward.
Think: a tax dashboard. Dense with information but well-organised. Uses
warmth and urgency cues effectively. Distinct from the invoice module's
document metaphor.

1. ACCENT COLOUR
   Assign the MTD module a dedicated accent — a rich indigo or teal tone
   distinct from the invoice slate/blue-grey. Apply this accent to:
   - The MtdDashboardWidget header bar and tax year badge
   - The Q1/Q2/Q3/Q4 active tab indicator in mtdQuarterlySummary.tsx
   - The large total tax figure in mtdAnnualEstimate.tsx summary card
   - The Submit/Save button in addMtdTransaction.tsx
   - Section heading underlines or left borders in the quarterly summary cards

2. SUMMARY CARD — mtdAnnualEstimate.tsx
   The total tax summary card is the most important element in the MTD module.
   Give it genuine visual weight:
   - Use the MTD accent colour as a solid full-bleed background (not just a
     border or tint)
   - The totalTaxAndNI figure should be the largest text on any screen in the
     entire app — make the user feel the number
   - The effective rate and quarterly set-aside should sit below in a smaller
     weight, clearly secondary
   - In dark mode, shift the background to a darker shade of the same accent
     ramp — do not invert to white

3. DEADLINE URGENCY SYSTEM
   The four urgency states must be visually unambiguous:
   - Overdue: use the app's danger semantic token for border, badge background,
     and text. Add a subtle pulsing left border or dot animation using
     react-native-reanimated if it is already used in the app — if not, a
     solid strong border is sufficient
   - Urgent (≤14 days): warning token. The card should feel noticeably
     different from "soon" — consider a slightly heavier border width (2px vs
     1px) to reinforce urgency without relying on colour alone
   - Soon (≤30 days): a softer warning or amber tint — clearly different from
     ok but not alarming
   - OK: success token, muted presentation — these cards should recede
     visually so attention goes to the urgent/overdue items first

4. QUARTERLY SUMMARY CARDS
   The Income, Allowable Expenses, and Disallowable Expenses sections in
   mtdQuarterlySummary.tsx should each have a distinct left border colour:
   - Income section: success/green token (money coming in)
   - Allowable expenses section: primary/neutral token (legitimate deductions)
   - Disallowable expenses section: warning/amber token (tracked but cannot
     be deducted — user should notice this section differently)
   Zero-value rows should be visually dimmed (muted text, no border accent on
   the row) so the user's eye is drawn only to rows with actual values.

5. TAX BAND BAR — mtdAnnualEstimate.tsx
   The SVG horizontal segmented bar should use colours that carry meaning:
   - Personal allowance segment: success token (tax-free zone — positive)
   - Basic rate segment: primary/accent token (standard taxation)
   - Higher rate segment: warning or danger token (elevated taxation — the
     user should feel this segment is significant if it appears)
   The bar height should be at least 20px so it reads clearly. Add rounded
   caps to the leftmost and rightmost edges of the bar. The legend below
   should align horizontally and use the same font size as chart labels in
   charts.tsx.

6. TRANSACTION FORM — addMtdTransaction.tsx
   The income/expense toggle at the top is the first interaction. Make it
   prominent:
   - Income active state: success token background with white text
   - Expense active state: danger token background with white text
   - Inactive state: muted surface, muted text — clearly unselected
   The quarter helper text below the date field ("This falls in Q1 — 6 Apr
   to 5 Jul 2025") should be styled as an informational pill or badge —
   not plain text — so it reads as a confirmation rather than a label.
   The HMRC category picker should visually group allowable and disallowable
   categories with a section divider label styled in the MTD accent colour.

7. DASHBOARD WIDGET — MtdDashboardWidget
   The widget on the home screen is the MTD module's shopfront. It should
   have more visual presence than other home screen cards:
   - Use the MTD accent as a header background strip (not the full card)
   - The two metric tiles should have a subtle inset style (slightly darker
     background than the card surface) to make the numbers pop
   - The next deadline row should use the urgency colour system — the dot
     and days counter should match the deadline's DeadlineStatus colour
   - The quick-nav button row should use a hairline top border to separate
     it from the content, and each button should have a subtle press state

---

### SHARED SYSTEM — Rules that apply to both modules

## SPACING CONSISTENCY
Do not introduce new spacing values. Use only the increments already present
in the existing screens. MTD and Invoice screens should feel equally spaced —
the difference is in colour and typography, not in layout density.

## BORDER RADIUS CONSISTENCY
Both modules use the same border radius values as the rest of the app.
The visual distinction comes from border colours and card personality,
not from making one module more rounded than the other.

## DARK MODE
Every colour applied in this pass must be a ThemeContext token or a Tailwind
class that has a documented dark: variant applied. After completing all style
changes, toggle the theme and check every modified screen. No colour should
be invisible, unreadable, or clash in dark mode.

## FONT WEIGHTS
Use only the two weights already in the app's convention (read theme.ts to
confirm what they are). Do not introduce medium/semibold/extrabold weights
that are not already in use — this creates inconsistency across the app.

NO NEW PACKAGES
Do not install any new icon libraries, animation libraries, or UI kits.
Use what is already in the project.

---

## FINAL VERIFICATION CHECKLIST

After completing all style changes:

[ ] Open invoices.tsx — invoice cards have the left border accent stripe
[ ] Open createInvoice.tsx — section labels are uppercase tracked, totals
    are larger than line items, amounts are tabular-nums aligned
[ ] Open createEstimate.tsx — visually softer than createInvoice, estimate
    badge uses italic style
[ ] Toggle dark mode on invoices.tsx — status badges remain legible
[ ] Open mtdDeadlines.tsx — overdue items are immediately visually dominant
    over ok items, urgency hierarchy is unambiguous
[ ] Open mtdQuarterlySummary.tsx — income/allowable/disallowable sections
    have distinct left border colours, zero rows are clearly dimmed
[ ] Open mtdAnnualEstimate.tsx — summary card has full-bleed accent
    background, total tax figure is the visually dominant element on screen,
    tax band bar has correctly coloured segments with rounded end caps
[ ] Open addMtdTransaction.tsx — income/expense toggle is visually bold,
    quarter helper text renders as a badge not plain text
[ ] Open home.tsx with MtdDashboardWidget — widget has clear visual presence,
    deadline row uses correct urgency colour, quick-nav row has separator
[ ] Toggle dark mode on all MTD screens — all colours adapt correctly
[ ] Run npx tsc --noEmit — zero type errors
[ ] Invoice PDF (templates/invoiceTemplate.ts) — accent colour and typography
    match the updated screen identity
### Based on merged `refactore-branch` → `main` (March 2026)

**Project:** `invoiceApp` (github.com/MarekKabala1/invoiceApp)
**Goal:** Add Making Tax Digital (MTD) for Income Tax helper functionality — quarterly expense tracking against HMRC categories, deadline tracking, and tax estimation. No HMRC API submission, no authentication. All data stays local in the existing SQLite/Drizzle database.
**Constraint:** No new npm packages. Use only what is already installed.

**Project information to add from expo web site eas**

## New project created on eas console

npm install --global eas-cli && npx create-expo-app invoicemtd && cd invoicemtd && eas init --id 207fb79c-9c74-44b7-a97e-2af975256b64

## Existing Project

npm install --global eas-cli && eas init --id 207fb79c-9c74-44b7-a97e-2af975256b64

---

## Phase 0 — Fork Setup (Do This Before Any Code)

All MTD work happens in a **fork** of `invoiceApp`, not directly in the original repository. This keeps the original app clean and gives you full ownership of the MTD codebase to develop, publish, and maintain independently.

### Step 0.1 — Fork the repository on GitHub

1. Go to `https://github.com/MarekKabala1/invoiceApp`
2. Click the **Fork** button (top right)
3. Choose your own GitHub account as the destination
4. Name the fork — suggested: `invoiceApp-mtd` or `invoiceApp-selfemployed`
5. Ensure **"Copy the `main` branch only"** is selected (the refactore-branch has already been merged to main)
6. Click **Create fork**

Your fork URL will be: `https://github.com/YOUR_USERNAME/invoiceApp-mtd`

### Step 0.2 — Clone your fork locally

```bash
git clone https://github.com/YOUR_USERNAME/invoiceApp-mtd.git
cd invoiceApp-mtd
```

### Step 0.3 — Add the original repo as an upstream remote

This lets you pull future bug fixes or features from the original `invoiceApp` into your fork without losing your MTD work.

```bash
git remote add upstream https://github.com/MarekKabala1/invoiceApp.git
git remote -v
# Should show:
# origin    https://github.com/YOUR_USERNAME/invoiceApp-mtd.git (fetch/push)
# upstream  https://github.com/MarekKabala1/invoiceApp.git (fetch/push)
```

### Step 0.4 — Create a dedicated MTD feature branch

Never build directly on `main` in the fork. Create a branch so you can open a clean PR or roll back if needed.

```bash
git checkout -b feature/mtd-income-tax
```

All MTD implementation work from Step 1 onwards happens on this branch.

### Step 0.5 — Install dependencies

```bash
npm install
```

Verify the app boots before touching anything:

```bash
npx expo start
```

### Step 0.6 — Update app identity (optional but recommended)

If you plan to publish this as a separate app, update `app.json`:
- Change `"name"` from `"Invoicing-Budget"` to something like `"Invoicing & MTD Tax"`
- Change `"slug"` to match your new fork name
- Change `"ios.bundleIdentifier"` and `"android.package"` to your own identifiers
- Update the `"owner"` field to your Expo account username
- Update the EAS `"projectId"` if you register a new EAS project

This is optional — if you are building this purely for personal use and not publishing to app stores, you can skip it and use the existing identifiers.

### Step 0.7 — How to pull upstream updates in future

When the original `invoiceApp` gets new features or bug fixes that you want to bring into your fork:

```bash
git fetch upstream
git checkout main
git merge upstream/main
git checkout feature/mtd-income-tax
git rebase main
```

Resolve any conflicts, then continue. The MTD files are entirely new files (`types/mtd.ts`, `utils/mtdDates.ts`, `db/mtdOperations.ts`, etc.) so conflicts will only occur in the four files you modify (`db/schema.ts`, `app/_layout.tsx`, `app/(tabs)/home.tsx`, `app/(tabs)/budget.tsx`).

### Step 0.8 — Branch strategy going forward

| Branch | Purpose |
|--------|---------|
| `main` | Stays in sync with upstream `invoiceApp` via `git merge upstream/main` |
| `feature/mtd-income-tax` | All MTD implementation — this is where Steps 1–20 are done |
| `feature/mtd-*` | Any future MTD sub-features (e.g. `feature/mtd-hmrc-api` when ready to add submission) |

---

## What Changed in the Merge — Full Diff vs Previous Plan

The refactore-branch added substantial new features that change how the plan must be written. Every integration point is now different. Here is what is new:

### New screens
- `app/(tabs)/scanner.tsx` — document scanner tab (new tab in the bottom nav)
- `app/(stack)/createEstimate.tsx` — estimate creation screen
- `app/(stack)/termsAndConditions.tsx` — terms and conditions for invoices/estimates
- `app/(stack)/(user)/userInfoForm.tsx` — separate user info form screen (split from userInfo)

### New components
- `components/EstimateForm/` — folder of estimate form components
- `components/CustomerForm/` — folder of customer form components
- `components/UserForm/` — folder of user form components
- `components/DocumentScanner.tsx` — document scanner UI component
- `components/AddToBudgetModal.tsx` — modal for adding scanned doc data to budget
- `components/TransactionForm.tsx` — standalone transaction form component
- `components/ThemeToggle.tsx` — light/dark theme toggle

### New hooks folder (entirely new in this branch)
- `hooks/useAddInvoiceToBudget.ts`
- `hooks/useBudgetData.ts`
- `hooks/useCameraScanner.ts`
- `hooks/useCustomerData.ts`
- `hooks/useEstimateData.ts`
- `hooks/useInvoiceData.ts`
- `hooks/useIsInvoicePaid.ts`
- `hooks/useTransaction.ts`
- `hooks/useUserData.ts`

### New/expanded DB layer
- `db/config.ts` — database configuration (new separate file)
- `db/zodSchema.ts` — Zod validation schemas co-located with DB (new)
- `db/invoiceOperations.ts` — invoice-specific DB operations (new)
- `db/queries.ts` — general DB queries (new, separate from schema)
- `db/schema.ts` — now contains estimates table, updated invoice/transaction tables

### New utils
- `utils/categories.ts` — budget categories (replaces inline category data)
- `utils/customerOperations.ts`
- `utils/emailOperations.ts`
- `utils/estimateCalculations.ts`
- `utils/estimateOperations.ts`
- `utils/generateUuid.ts` — UUID helper (wrapper around react-native-uuid)
- `utils/getCurrencySymbol.ts`
- `utils/invoiceCalculations.ts`
- `utils/invoiceFormOperations.ts`
- `utils/invoiceGrouping.ts`
- `utils/pdfOperations.ts`
- `utils/permissions.ts`
- `utils/textHelpers.ts`
- `utils/theme.ts`
- `utils/transactionCalculation.ts`
- `utils/transactionOperations.ts`

### New context
- `context/ThemeContext.tsx` — theme state (new, alongside existing InvoiceContext)

### New templates
- `templates/estimateTemplate.ts`
- `templates/emailRemaiderTemplate.ts` (was already there, now expanded)

### New technology
- **ML Kit Document Scanner** (`react-native-mlkit-document-scanner`) — added to README as a dependency. **This is a new native package** — it will need `expo prebuild` and cannot run in Expo Go.

### Tests
- The branch added tests (`jest-expo` was already configured). The `hooks/` folder is the most likely location since React hooks are the new testable units. The jest preset is `jest-expo` — all tests use React Native Testing Library patterns.

### Key architectural change: hooks layer
The app has moved from calling DB operations directly in screens to using custom hooks. This is critical for how MTD must be integrated — **MTD must follow the same hooks pattern, not write queries directly in screens.**

### Key architectural change: DB is now split
The DB layer is no longer just `schema.ts`. It now has `config.ts`, `queries.ts`, `invoiceOperations.ts`, and `zodSchema.ts`. MTD queries belong in a new `db/mtdOperations.ts` file following this pattern.

### Key architectural change: UUID
`utils/generateUuid.ts` is a project-level wrapper. MTD must import UUID from there, not directly from `react-native-uuid`.

### Key architectural change: categories
`utils/categories.ts` holds budget category definitions. MTD expense categories belong in a new `utils/mtdCategories.ts` following the same pattern.

### Key architectural change: theme
`context/ThemeContext.tsx` + `utils/theme.ts` + `components/ThemeToggle.tsx` means the app now has a proper dark/light theme system. All new MTD screens must consume `ThemeContext` for colours, not hardcode them.

---

## Confirmed Complete File Structure (Post-Merge)

```
invoiceApp/
├── app/
│   ├── (tabs)/
│   │   ├── home.tsx
│   │   ├── charts.tsx
│   │   ├── budget.tsx
│   │   ├── invoices.tsx
│   │   └── scanner.tsx                    ← NEW
│   ├── (stack)/
│   │   ├── clientInfo.tsx
│   │   ├── addTransaction.tsx
│   │   ├── createInvoice.tsx
│   │   ├── createEstimate.tsx             ← NEW
│   │   ├── termsAndConditions.tsx         ← NEW
│   │   └── (user)/
│   │       ├── userInfo.tsx
│   │       ├── bankDetailsForm.tsx
│   │       └── userInfoForm.tsx           ← NEW
│   ├── index.tsx
│   └── _layout.tsx
├── components/
│   ├── InvoiceForm/
│   ├── EstimateForm/                      ← NEW folder
│   ├── CustomerForm/                      ← NEW folder
│   ├── UserForm/                          ← NEW folder
│   ├── BaseCard.tsx
│   ├── DocumentScanner.tsx                ← NEW
│   ├── AddToBudgetModal.tsx               ← NEW
│   ├── TransactionForm.tsx                ← NEW
│   └── ThemeToggle.tsx                    ← NEW
├── context/
│   ├── InvoiceContext.tsx
│   └── ThemeContext.tsx                   ← NEW
├── db/
│   ├── config.ts                          ← NEW
│   ├── schema.ts                          ← UPDATED (estimates + more)
│   ├── zodSchema.ts                       ← NEW
│   ├── invoiceOperations.ts               ← NEW
│   └── queries.ts                         ← NEW
├── drizzle/
│   ├── migrations.js
│   ├── 0000_Sqlite_init.sql
│   └── meta/
├── hooks/                                 ← NEW folder (entire)
│   ├── useAddInvoiceToBudget.ts
│   ├── useBudgetData.ts
│   ├── useCameraScanner.ts
│   ├── useCustomerData.ts
│   ├── useEstimateData.ts
│   ├── useInvoiceData.ts
│   ├── useIsInvoicePaid.ts
│   ├── useTransaction.ts
│   └── useUserData.ts
├── utils/
│   ├── categories.ts                      ← NEW
│   ├── customerOperations.ts              ← NEW
│   ├── emailOperations.ts                 ← NEW
│   ├── estimateCalculations.ts            ← NEW
│   ├── estimateOperations.ts              ← NEW
│   ├── generateUuid.ts                    ← NEW
│   ├── getCurrencySymbol.ts               ← NEW
│   ├── invoiceCalculations.ts             ← NEW
│   ├── invoiceFormOperations.ts           ← NEW
│   ├── invoiceGrouping.ts                 ← NEW
│   ├── pdfOperations.ts                   ← NEW
│   ├── permissions.ts                     ← NEW
│   ├── textHelpers.ts                     ← NEW
│   ├── theme.ts                           ← NEW
│   ├── transactionCalculation.ts          ← NEW
│   └── transactionOperations.ts           ← NEW
├── templates/
│   ├── emailRemaiderTemplate.ts
│   ├── estimateTemplate.ts                ← NEW
│   └── invoiceTemplate.ts
├── types/
│   └── index.ts
└── assets/
```

---

## Dependencies (Confirmed from package.json — No Changes from Merge)

All packages are identical to before the merge. The new ML Kit scanner is referenced in the README but **not yet in `package.json`** — it has been added to the feature list as a work-in-progress item.

Key packages relevant to MTD integration:
- `drizzle-orm ^0.33.0` + `expo-sqlite ~14.0.6`
- `react-native-uuid ^2.0.2` — wrapped in `utils/generateUuid.ts`
- `date-fns ^4.1.0`
- `react-hook-form ^7.53.0` + `zod ^3.23.8` + `@hookform/resolvers`
- `react-native-chart-kit ^6.12.0` + `react-native-svg 15.2.0`
- `nativewind ^4.0.1` + `tailwindcss ^3.4.10`
- `@react-native-community/datetimepicker 8.0.1`
- `@react-native-picker/picker 2.7.5`
- `jest-expo ^51.0.0` + `@types/jest` — test infrastructure already set up

---

## Overview of All Changes

### Files to CREATE (new)

| File | Purpose |
|------|---------|
| `types/mtd.ts` | All MTD TypeScript types (separate file, not polluting main types/index.ts) |
| `utils/mtdCategories.ts` | HMRC expense category definitions — follows `utils/categories.ts` pattern |
| `utils/mtdDates.ts` | UK tax year + quarter date calculations using `date-fns` |
| `utils/mtdTaxCalc.ts` | Income Tax + NI estimation, 2025-26 rates |
| `db/mtdOperations.ts` | All MTD DB operations — follows `db/invoiceOperations.ts` + `db/queries.ts` pattern |
| `hooks/useMtdData.ts` | MTD data hook — follows `hooks/useBudgetData.ts` pattern |
| `hooks/useMtdTransaction.ts` | MTD transaction add/delete hook — follows `hooks/useTransaction.ts` pattern |
| `hooks/useMtdDeadlines.ts` | Computed deadline hook — follows existing hooks pattern |
| `app/(stack)/mtdDeadlines.tsx` | Deadline tracker screen |
| `app/(stack)/mtdQuarterlySummary.tsx` | Per-quarter income/expense breakdown |
| `app/(stack)/mtdAnnualEstimate.tsx` | Full-year tax estimate screen |
| `app/(stack)/addMtdTransaction.tsx` | Add MTD income/expense record |
| `components/MtdDashboardWidget.tsx` | Compact summary card for home tab |
| `__tests__/utils/mtdDates.test.ts` | Unit tests for date/quarter logic |
| `__tests__/utils/mtdTaxCalc.test.ts` | Unit tests for tax calculation logic |
| `__tests__/hooks/useMtdData.test.ts` | Hook tests following existing test patterns |

### Files to MODIFY (existing)

| File | What changes |
|------|-------------|
| `db/schema.ts` | Append 3 new Drizzle table definitions |
| `app/_layout.tsx` | Register 4 new stack screens |
| `app/(tabs)/home.tsx` | Import and render `MtdDashboardWidget` |
| `app/(tabs)/budget.tsx` | Add navigation link to MTD add transaction screen |

### Files to CREATE (infrastructure)

| File | Purpose |
|------|---------|
| `drizzle/XXXX_add_mtd_tables.sql` | Generated by `npx drizzle-kit generate` after schema change |

---

## Step-by-Step Implementation Plan

---

### STEP 1 — Read these existing files before writing a single line

Before implementing anything, open and read the following files in full. The MTD code must match their patterns exactly — naming conventions, import styles, export styles, and error handling:

- `db/config.ts` — to know how `db` is exported and how to import it in `db/mtdOperations.ts`
- `db/queries.ts` — to see the query pattern (do they use `db.select().from()` or `db.query.*`?)
- `db/invoiceOperations.ts` — to match the operations file pattern
- `db/zodSchema.ts` — to see whether Zod schemas are co-located with DB or separately in types
- `db/schema.ts` — to see the full existing schema before appending
- `utils/categories.ts` — to match the category definition pattern for `utils/mtdCategories.ts`
- `utils/generateUuid.ts` — to know the exact import and call signature for UUID generation
- `utils/transactionCalculation.ts` — to understand how existing calculations are structured
- `utils/transactionOperations.ts` — to match the operations utility pattern
- `context/ThemeContext.tsx` — to know how to consume the theme in new screens
- `utils/theme.ts` — to see the theme helper functions/types available
- `hooks/useBudgetData.ts` — to match the data hook pattern
- `hooks/useTransaction.ts` — to match the transaction hook pattern
- `types/index.ts` — to see existing types before deciding what to add
- `app/_layout.tsx` — to see how existing stack screens are registered
- `app/(tabs)/home.tsx` — to see where to insert the MTD widget
- `app/(tabs)/budget.tsx` — to see where to insert the MTD navigation link
- Any existing `__tests__/` folder — to see how tests are structured, what setup files exist, and what mocking pattern is used

**Why first:** Every subsequent decision depends on knowing these patterns. Writing MTD code that doesn't match the project's conventions means it won't fit and will cause merge conflicts or bugs.

---

### STEP 2 — Create `types/mtd.ts`

**File:** `types/mtd.ts` (new file — do NOT add to `types/index.ts`)

Creating a separate file rather than appending to `types/index.ts` keeps MTD types isolated and easy to remove or replace. Import from this file in all MTD-specific code.

Export the following:

**`ExpenseCategory`** — union type of all 12 HMRC category string literals matching the exact API field names:
`'turnover' | 'costOfGoodsAllowable' | 'employeeCosts' | 'premisesRunningCosts' | 'maintenanceCosts' | 'advertisingCosts' | 'businessEntertainmentCosts' | 'interestOnBankLoans' | 'professionalFees' | 'depreciation' | 'otherAllowableExpenses' | 'otherDisallowableExpenses'`

**`EXPENSE_CATEGORIES`** — `readonly` const array of all 12 `ExpenseCategory` values (for iteration and Zod enum construction)

**`ALLOWABLE_CATEGORIES`** — `readonly` const array of the 10 allowable expense categories (excludes `businessEntertainmentCosts` and `otherDisallowableExpenses`)

**`TaxQuarter`** — interface: `{ quarter: 1|2|3|4; taxYear: string; periodStart: string; periodEnd: string; submissionDeadline: string; label: string }`

**`TaxYear`** — interface: `{ label: string; start: string; end: string; finalDeclarationDeadline: string; quarters: TaxQuarter[] }`

**`DeadlineStatus`** — union: `'overdue' | 'urgent' | 'soon' | 'ok'`

**`DeadlineItem`** — interface: `{ type: 'quarterly'|'final_declaration'; label: string; deadline: string; deadlineFormatted: string; daysUntil: number; status: DeadlineStatus; taxYear: string; quarter?: 1|2|3|4 }`

**`TaxRates`** — interface: `{ personalAllowance: number; basicRateThreshold: number; higherRateThreshold: number; basicRate: number; higherRate: number; additionalRate: number; ni4LowerProfitsLimit: number; ni4UpperProfitsLimit: number; ni4LowerRate: number; ni4UpperRate: number; ni2WeeklyRate: number; ni2SmallEarningsException: number }`

**`TaxEstimate`** — interface: `{ grossIncome: number; totalAllowableExpenses: number; netProfit: number; taxableProfit: number; basicRateTax: number; higherRateTax: number; additionalRateTax: number; totalIncomeTax: number; class2NI: number; class4NI: number; totalNI: number; totalTaxAndNI: number; effectiveRate: number; estimatedQuarterlyTax: number; rates: TaxRates }`

**`QuarterAggregates`** — interface with one `number` field per `ExpenseCategory` key, plus `totalAllowableExpenses: number` and `netProfit: number`

**`NewMtdTransaction`** — interface: `{ date: string; description: string; amount: number; type: 'income'|'expense'; category: ExpenseCategory; receiptRef?: string; notes?: string }`

**`MtdTransactionStatus`** — union: `'not_started' | 'in_progress' | 'ready' | 'submitted'`

**`MtdAnnualStatus`** — union: `'in_progress' | 'ready' | 'filed'`

**Why second:** All subsequent files import from here. Types must exist before any implementation.

---

### STEP 3 — Create `utils/mtdCategories.ts`

**File:** `utils/mtdCategories.ts` (new file — follows `utils/categories.ts` pattern)

Open `utils/categories.ts` first to match its exact export style.

Export:

**`EXPENSE_CATEGORY_LABELS`** — `Record<ExpenseCategory, string>` with human-readable labels matching HMRC's own terminology: `turnover: 'Turnover / Sales'`, `costOfGoodsAllowable: 'Cost of goods & materials'`, `employeeCosts: 'Employee costs'`, `premisesRunningCosts: 'Premises & running costs'`, `maintenanceCosts: 'Repairs & maintenance'`, `advertisingCosts: 'Advertising & marketing'`, `businessEntertainmentCosts: 'Business entertainment (disallowable)'`, `interestOnBankLoans: 'Bank interest & finance charges'`, `professionalFees: 'Professional fees'`, `depreciation: 'Depreciation / capital allowances'`, `otherAllowableExpenses: 'Other allowable expenses'`, `otherDisallowableExpenses: 'Other disallowable expenses'`

**`isAllowable(category: ExpenseCategory): boolean`** — returns `true` for the 10 allowable categories, `false` for `businessEntertainmentCosts` and `otherDisallowableExpenses`

**`INCOME_CATEGORIES`** — array containing just `'turnover'`, exported for use in form pickers

**`EXPENSE_ONLY_CATEGORIES`** — array of the 11 non-income `ExpenseCategory` values, for use in expense form pickers

**`STATUS_DEADLINE_COLOR`** — `Record<DeadlineStatus, string>` mapping to NativeWind text colour classes. Match the colour naming convention used in `utils/theme.ts` if that file defines colour tokens; otherwise use direct Tailwind classes: `overdue: 'text-red-600'`, `urgent: 'text-orange-500'`, `soon: 'text-yellow-600'`, `ok: 'text-green-600'`

**`STATUS_DEADLINE_DOT`** — `Record<DeadlineStatus, string>` for dot indicator background classes

**`STATUS_DEADLINE_BADGE_BG`** — `Record<DeadlineStatus, string>` for badge background classes

**`STATUS_DEADLINE_BORDER`** — `Record<DeadlineStatus, string>` for card border classes

**`STATUS_DEADLINE_LABEL`** — `Record<DeadlineStatus, string>`: `overdue: 'OVERDUE'`, `urgent: 'DUE SOON'`, `soon: 'UPCOMING'`, `ok: 'ON TRACK'`

**Why third:** The hooks, screens, and DB operations all need category constants. Having them in a dedicated utils file keeps them importable without creating circular dependencies.

---

### STEP 4 — Create `utils/mtdDates.ts`

**File:** `utils/mtdDates.ts` (new file)

Pure TypeScript — no React Native or Expo imports. Use `date-fns` (already installed at v4) for all formatting. Import types from `types/mtd.ts`.

Export the following functions:

**`toISO(date: Date): string`** — formats a Date as `YYYY-MM-DD` using local time (not UTC), using `date-fns format(date, 'yyyy-MM-dd')`

**`fromISO(s: string): Date`** — parses a `YYYY-MM-DD` string into a local-midnight Date using `date-fns parseISO`

**`taxYearForDate(date: Date): number`** — returns the start calendar year of the UK tax year containing `date`. If the date is before 6 April of its calendar year, return `year - 1`; from 6 April, return `year`

**`taxYearLabel(startYear: number): string`** — returns e.g. `'2025-26'` (two-digit suffix)

**`currentTaxYearStart(): number`** — calls `taxYearForDate(new Date())`

**`quartersForTaxYear(startYear: number): TaxQuarter[]`** — returns 4 `TaxQuarter` objects. Fixed boundaries: Q1 6Apr–5Jul deadline 7Aug, Q2 6Jul–5Oct deadline 7Nov, Q3 6Oct–5Jan(+1yr) deadline 7Feb(+1yr), Q4 6Jan(+1yr)–5Apr(+1yr) deadline 7May(+1yr). All dates as ISO strings

**`buildTaxYear(startYear: number): TaxYear`** — full `TaxYear` object. `finalDeclarationDeadline` is always `${startYear + 2}-01-31`

**`currentTaxYear(): TaxYear`** — calls `buildTaxYear(currentTaxYearStart())`

**`quarterForDate(date: Date): TaxQuarter`** — determines which quarter a date falls into by comparing ISO string of the date against `periodStart` and `periodEnd` of each quarter in `quartersForTaxYear(taxYearForDate(date))`

**`daysUntil(isoDeadline: string): number`** — integer days from local midnight today to the deadline. Uses `date-fns differenceInCalendarDays`. Negative means overdue

**`deadlineStatus(isoDeadline: string): DeadlineStatus`** — `'overdue'` if negative, `'urgent'` if ≤14, `'soon'` if ≤30, `'ok'` otherwise

**`formatDeadline(isoDeadline: string): string`** — returns `'7 August 2025'` style string using `date-fns format(date, 'd MMMM yyyy')`

**`upcomingDeadlines(lookAheadYears?: number): DeadlineItem[]`** — all quarterly + final declaration deadlines for the next N tax years (default 2), filtered to `daysUntil > -90` (keep slightly overdue ones so user sees them), sorted by `deadline` ascending

**Why fourth:** `db/mtdOperations.ts` calls `quarterForDate` and `toISO`. The hooks call `currentTaxYear` and `upcomingDeadlines`. This must exist before those files.

---

### STEP 5 — Create `utils/mtdTaxCalc.ts`

**File:** `utils/mtdTaxCalc.ts` (new file)

Pure TypeScript — no React Native imports. Import `TaxRates` and `TaxEstimate` from `types/mtd.ts`.

Add a prominent comment at the top: `// ESTIMATES ONLY — not official HMRC calculations. Update RATES_2025_26 each April when HMRC publishes new rates.`

Export:

**`RATES_2025_26: TaxRates`** — const object with 2025-26 values: `personalAllowance: 12570`, `basicRateThreshold: 50270`, `higherRateThreshold: 125140`, `basicRate: 0.20`, `higherRate: 0.40`, `additionalRate: 0.45`, `ni4LowerProfitsLimit: 12570`, `ni4UpperProfitsLimit: 50270`, `ni4LowerRate: 0.06`, `ni4UpperRate: 0.02`, `ni2WeeklyRate: 3.45`, `ni2SmallEarningsException: 12570`

**`estimateTax(grossIncome: number, totalAllowableExpenses: number, rates?: TaxRates): TaxEstimate`** — computes: `netProfit = max(0, grossIncome - totalAllowableExpenses)`, `taxableProfit = max(0, netProfit - personalAllowance)`, then income tax in three bands (basic up to £37,700 at 20%, higher up to £74,870 more at 40%, additional above that at 45%), `class2NI = ni2WeeklyRate * 52` if `netProfit >= ni2SmallEarningsException` else `0`, `class4NI = (profits between NI limits) * ni4LowerRate + (profits above upper limit) * ni4UpperRate`, all totals, `effectiveRate = totalTaxAndNI / grossIncome` (0 if grossIncome is 0), `estimatedQuarterlyTax = totalTaxAndNI / 4`

**`projectFullYearTax(currentQuarter: 1|2|3|4, incomeToDate: number, expensesToDate: number, rates?: TaxRates): TaxEstimate`** — multiplies both inputs by `4 / currentQuarter` then calls `estimateTax`

**`formatGBP(amount: number): string`** — `Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2 }).format(amount)`. Check `utils/getCurrencySymbol.ts` first — if the project already has a GBP formatter, use that instead

**`formatPercent(rate: number): string`** — e.g. `'21.3%'`

**Why fifth:** `db/mtdOperations.ts` calls `estimateTax` when refreshing annual summary. The annual estimate screen also calls it directly. Must exist before those files.

---

### STEP 6 — Extend `db/schema.ts`

**File:** `db/schema.ts` (modify — append to the end only)

Read the entire existing file first. Identify the import line at the top (likely `import { sqliteTable, text, real, integer } from 'drizzle-orm/sqlite-core'`) and check whether `real` and `integer` are already imported — add any that are missing to the existing import, do not duplicate it.

Append three new `sqliteTable` definitions at the bottom of the file without touching any existing table:

**`mtdTransactions`** table — columns: `id` text PK, `date` text not null, `description` text not null, `amount` real not null, `type` text not null (enum `income|expense`), `category` text not null, `taxYear` text not null, `quarter` integer not null, `receiptRef` text nullable, `notes` text nullable, `createdAt` text not null

**`mtdQuarterlySummary`** table — columns: `id` text PK, `taxYear` text not null, `quarter` integer not null, `periodStart` text not null, `periodEnd` text not null, `submissionDeadline` text not null, `totalTurnover` real not null default 0, one real column per expense category (12 columns using snake_case names to match Drizzle convention), `totalAllowableExpenses` real not null default 0, `netProfit` real not null default 0, `status` text not null default `'not_started'`, `lastCalculatedAt` text nullable, `updatedAt` text not null. Add a unique constraint on `(taxYear, quarter)`

**`mtdAnnualSummary`** table — columns: `id` text PK, `taxYear` text not null unique, `finalDeclarationDeadline` text not null, `totalTurnover` real not null default 0, `totalAllowableExpenses` real not null default 0, `netProfit` real not null default 0, `estimatedTaxableProfit` real not null default 0, `estimatedIncomeTax` real not null default 0, `estimatedNI` real not null default 0, `estimatedTotalTax` real not null default 0, `personalAllowanceUsed` real not null default 12570, `status` text not null default `'in_progress'`, `updatedAt` text not null

Export all three tables by name so they can be imported in `db/mtdOperations.ts`.

**Why sixth:** The schema must be updated before the migration can be generated. The migration must exist before the operations file can be tested.

---

### STEP 7 — Generate the database migration

**Action:** Run `npx drizzle-kit generate` in the project root.

This reads `drizzle.config.ts` (schema at `./db/schema.ts`, output at `./drizzle`, dialect `sqlite`, driver `expo`) and produces a new numbered SQL file in `./drizzle/`. The file will contain three `CREATE TABLE IF NOT EXISTS` statements for the three new tables plus the unique constraint on `mtd_quarterly_summary`.

The existing migration setup in `drizzle/migrations.js` handles applying this file automatically when the app launches via `expo-sqlite`'s migration runner.

Do not manually edit the generated SQL. Commit it as-is.

**Why seventh:** The migration file is infrastructure that everything depends on. Generate it immediately after the schema change so the DB is ready when the operations file is tested.

---

### STEP 8 — Create `db/mtdOperations.ts`

**File:** `db/mtdOperations.ts` (new file — follows `db/invoiceOperations.ts` and `db/queries.ts` patterns)

Read `db/config.ts` to know the exact import path for `db`. Read `db/invoiceOperations.ts` to match the function signature and error-handling style. Read `db/queries.ts` to match the query builder style (`db.select().from().where()` vs `db.query.*`).

Import: `db` from `db/config.ts`, the three MTD tables from `db/schema.ts`, `eq` and `and` from `drizzle-orm`, `quarterForDate`, `toISO`, `buildTaxYear`, `quartersForTaxYear`, `taxYearLabel`, `currentTaxYearStart` from `utils/mtdDates.ts`, `estimateTax`, `RATES_2025_26` from `utils/mtdTaxCalc.ts`, UUID generator from `utils/generateUuid.ts`, and MTD types from `types/mtd.ts`.

Implement and export:

**`addMtdTransaction(tx: NewMtdTransaction): Promise<void>`** — auto-derives `taxYear` and `quarter` by calling `quarterForDate(fromISO(tx.date))`, inserts into `mtdTransactions` with a new UUID and current timestamp as `createdAt`

**`getMtdTransactions(taxYear: string, quarter?: number): Promise<MtdTransactionRow[]>`** — selects from `mtdTransactions` filtered by `taxYear`, optionally by `quarter`, ordered by `date` descending. Define `MtdTransactionRow` as the inferred select type from the table

**`deleteMtdTransaction(id: string): Promise<void>`** — deletes by id

**`aggregateQuarter(taxYear: string, quarter: 1|2|3|4): Promise<QuarterAggregates>`** — selects all transactions for the given year/quarter, sums by category into a `QuarterAggregates` object. `totalAllowableExpenses` = sum of the 10 allowable categories only (not `businessEntertainmentCosts` or `otherDisallowableExpenses`). `netProfit` = `turnover - totalAllowableExpenses`

**`refreshQuarterlySummary(taxYear: string, quarter: 1|2|3|4): Promise<void>`** — calls `aggregateQuarter`, then upserts into `mtdQuarterlySummary` (check for existing row by `taxYear` + `quarter`; update if exists, insert if not). Sets `lastCalculatedAt` and `updatedAt`

**`getQuarterlySummaries(taxYear: string): Promise<MtdQuarterlySummaryRow[]>`** — returns all rows for the given tax year

**`refreshAnnualSummary(taxYear: string): Promise<void>`** — calls `aggregateQuarter` for all 4 quarters, sums totals, calls `estimateTax(RATES_2025_26)`, upserts `mtdAnnualSummary` with all derived fields and the `finalDeclarationDeadline` from `buildTaxYear`

**`getAnnualSummary(taxYear: string): Promise<MtdAnnualSummaryRow | null>`** — returns the annual summary row or null

**`refreshCurrentYear(): Promise<void>`** — convenience: refresh all 4 quarters then annual for `taxYearLabel(currentTaxYearStart())`

**Why eighth:** The hooks in steps 9–11 wrap these operations. Writing the operations layer before the hooks keeps the separation clean.

---

### STEP 9 — Create `hooks/useMtdTransaction.ts`

**File:** `hooks/useMtdTransaction.ts` (new file — follows `hooks/useTransaction.ts` pattern)

Read `hooks/useTransaction.ts` first to match the pattern exactly.

This hook handles adding and deleting MTD transactions and triggering the refresh cascade.

Export a default or named hook `useMtdTransaction` returning: `{ addTransaction, deleteTransaction, isLoading, error }` where:
- `addTransaction(tx: NewMtdTransaction): Promise<void>` — calls `addMtdTransaction`, then `refreshCurrentYear`, manages loading/error state
- `deleteTransaction(id: string): Promise<void>` — calls `deleteMtdTransaction`, then `refreshCurrentYear`, manages loading/error state
- `isLoading: boolean`
- `error: string | null`

**Why ninth:** The `addMtdTransaction` screen uses this hook. Screens must not call DB operations directly.

---

### STEP 10 — Create `hooks/useMtdData.ts`

**File:** `hooks/useMtdData.ts` (new file — follows `hooks/useBudgetData.ts` pattern)

Read `hooks/useBudgetData.ts` first to match its data-fetching and state pattern.

This hook loads aggregated MTD data for a given tax year and quarter.

Export a default or named hook `useMtdData` that accepts `{ taxYear: string; quarter: 1|2|3|4 }` and returns: `{ aggregates: QuarterAggregates | null; annualSummary: MtdAnnualSummaryRow | null; isLoading: boolean; error: string | null; refresh(): Promise<void> }` where:
- On mount and when inputs change: calls `aggregateQuarter(taxYear, quarter)` to get live aggregates, calls `getAnnualSummary(taxYear)` for the cached annual figures
- `refresh` triggers both calls again

**Why tenth:** The quarterly summary and annual estimate screens use this hook.

---

### STEP 11 — Create `hooks/useMtdDeadlines.ts`

**File:** `hooks/useMtdDeadlines.ts` (new file — follows existing hooks pattern)

A lightweight hook that exposes upcoming deadlines. No DB calls — pure computation from `utils/mtdDates.ts`.

Export a named hook `useMtdDeadlines` accepting `lookAheadYears?: number` (default 2) and returning: `{ deadlines: DeadlineItem[]; overdue: DeadlineItem[]; urgent: DeadlineItem[]; upcoming: DeadlineItem[]; nextDeadline: DeadlineItem | undefined }` where the four arrays are filtered subsets of the full sorted deadline list.

Uses `useMemo` to avoid recomputing on every render.

**Why eleventh:** The dashboard widget and deadlines screen both need this. Putting the logic in a hook means the widget and the screen share identical data without duplication.

---

### STEP 12 — Create `app/(stack)/addMtdTransaction.tsx`

**File:** `app/(stack)/addMtdTransaction.tsx` (new screen)

Read `app/(stack)/addTransaction.tsx` first — match its form layout, validation style, navigation pattern, and NativeWind class usage. Read `context/ThemeContext.tsx` to know how to apply theme colours.

Form built with `react-hook-form` + `zod`. Fields:

- **Income / Expense toggle** — two-button toggle at the top. Selecting Income resets category to `'turnover'`. Selecting Expense resets category to `'costOfGoodsAllowable'`
- **Date** — uses `@react-native-community/datetimepicker`. Display format `DD/MM/YYYY` via `date-fns format`. Store as `YYYY-MM-DD`. Below the date field show a read-only helper line: "This falls in Q{n} – {label}" by calling `quarterForDate` on the selected date
- **Amount** — numeric keyboard, decimals allowed, always positive. Zod: `z.coerce.number().positive()`
- **Description** — text input, required. Zod: `z.string().min(1)`
- **Category** — uses `@react-native-picker/picker` native picker. Income type: only show `'turnover'`. Expense type: show all 11 non-income categories from `EXPENSE_CATEGORY_LABELS`. Visually separate allowable from disallowable categories (add a disabled `Picker.Item` as a section divider label)
- **Notes** — optional multiline text input
- **Receipt ref** — optional text input for a reference number or photo note

On submit: call `addTransaction` from `useMtdTransaction`, on success show an alert `'Saved to Q{n} {taxYear}'`, then `router.back()`. Show validation errors inline below each field.

**Why twelfth:** Data entry screen — must exist so other screens have data to display during development.

---

### STEP 13 — Create `app/(stack)/mtdDeadlines.tsx`

**File:** `app/(stack)/mtdDeadlines.tsx` (new screen)

Read `context/ThemeContext.tsx` and a comparable existing screen to match NativeWind theming patterns.

Uses `useMtdDeadlines()` hook — no direct DB calls. All data is computed.

Layout: `ScrollView` with three sections — Overdue, Due within 14 days, Upcoming. Each section only renders if it has items. Each deadline is a card showing: type pill (`Q1 UPDATE` or `FINAL DECLARATION`), urgency badge (from `STATUS_DEADLINE_LABEL` and `STATUS_DEADLINE_COLOR`), label text, tax year, formatted deadline date, and days remaining/overdue count. Apply `STATUS_DEADLINE_BORDER` to the card border and `STATUS_DEADLINE_BADGE_BG` to the badge background.

At the bottom: an informational card explaining MTD quarterly obligations with a `Linking.openURL` link to `https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax`.

**Why thirteenth:** Simplest screen (no DB calls) — good to build early to verify routing is working before tackling the data-heavy screens.

---

### STEP 14 — Create `app/(stack)/mtdQuarterlySummary.tsx`

**File:** `app/(stack)/mtdQuarterlySummary.tsx` (new screen)

Uses `useMtdData` hook. Read `app/(tabs)/charts.tsx` to match how chart-heavy screens are structured. Read `context/ThemeContext.tsx` for theming.

Layout:
- Tax year label + horizontal Q1–Q4 tab row (scrollable). Active tab highlighted
- Below tabs: period info card showing start/end dates and submission deadline for the selected quarter
- On tab change: call hook with new quarter, show `ActivityIndicator` while loading
- **Income section card** — single row: Turnover / Sales
- **Allowable expenses section card** — one row per allowable category from `ALLOWABLE_CATEGORIES`. Dim zero-value rows. Total row at bottom (bold, with border separator above)
- **Disallowable expenses section card** — rows for `businessEntertainmentCosts` and `otherDisallowableExpenses`. Add a note below: "These are tracked but cannot be deducted from your tax bill"
- **Net profit row** — large, green if positive, red if negative
- **Quarterly tax estimate card** — calls `estimateTax` directly on the quarter's `turnover` and `totalAllowableExpenses`. Shows Income Tax estimate, Class 4 NI, Class 2 NI, total. Small disclaimer text below: "Estimate based on this quarter's figures only using 2025-26 rates"
- Header button or FAB navigating to `addMtdTransaction`

**Why fourteenth:** Depends on `useMtdData` and `estimateTax` being ready. Most important screen for day-to-day use.

---

### STEP 15 — Create `app/(stack)/mtdAnnualEstimate.tsx`

**File:** `app/(stack)/mtdAnnualEstimate.tsx` (new screen)

Uses `useMtdData` for each quarter. Read `app/(tabs)/charts.tsx` to match chart patterns. Uses `react-native-svg` (already installed) for the tax band bar.

On mount: call `aggregateQuarter` for all 4 quarters (or read from `useMtdData`). Count how many quarters have any non-zero data.

Conditions:
- **0 quarters have data** → empty state: "No transactions yet. Add income and expenses to see your tax estimate"
- **1–3 quarters have data** → show amber banner: "Projected from {n} of 4 quarters — figures extrapolated to a full year". Call `projectFullYearTax(completedQuarters, incomeToDate, expensesToDate)`
- **4 quarters have data** → call `estimateTax(totalIncome, totalExpenses)` on the full year

Sections:
- **Income & Profit card** — rows: Gross income, Total allowable expenses (bracketed), Net profit (bold), Personal allowance (dimmed, bracketed), Taxable profit (bold)
- **Tax band bar** — `react-native-svg` horizontal segmented bar. Three segments: personal allowance band (green), basic rate band (blue), higher rate band (purple). Bar shows the proportion of net profit in each band relative to `higherRateThreshold`. Colour legend below. Only render this if net profit > 0
- **Income Tax card** — one row per applicable band (hide higher/additional rate rows if profit doesn't reach them), total Income Tax row
- **National Insurance card** — Class 2 row, Class 4 row, total NI row
- **Summary card** — solid background (use indigo or match theme accent colour from `utils/theme.ts`). Shows `totalTaxAndNI` large, effective rate as percent, "Set aside per quarter: {estimatedQuarterlyTax}"
- **Key dates table** — all 4 quarterly deadlines + final declaration deadline for the current tax year
- **Disclaimer card** — yellow/amber. States: estimates only, uses 2025-26 rates, does not account for other income sources, pension contributions, gift aid, or capital gains. Link to `https://www.gov.uk/self-assessment-tax-returns`

**Why fifteenth:** Most complex screen. Build after all utility functions, hooks, and simpler screens are verified working.

---

### STEP 16 — Create `components/MtdDashboardWidget.tsx`

**File:** `components/MtdDashboardWidget.tsx` (new component)

Self-contained — no props. Loads its own data. Read `components/BaseCard.tsx` to match the card component pattern. Read `context/ThemeContext.tsx` to use theme colours correctly.

On mount:
- Call `aggregateQuarter(currentTaxYear().label, quarterForDate(new Date()).quarter)` for current quarter data
- Call `estimateTax` on the result
- Call `useMtdDeadlines()` for the next deadline

Display in a single rounded card (use `BaseCard` if it fits the use case, otherwise build a card using NativeWind matching existing card styles):
- **Header row** — "MTD for Income Tax" label + tax year badge + current quarter label (e.g. "Q1 – 6 Apr to 5 Jul 2025")
- **Two metric tiles side by side** — "Net profit Q{n}" and "Est. quarterly tax" (`totalTaxAndNI / 4`). Show `'...'` while loading
- **Next deadline row** — coloured dot, deadline label, days remaining/overdue using `STATUS_DEADLINE_COLOR`
- **Quick-nav row** — four equal-width buttons: "Deadlines", "Quarters", "Add record", "Tax est." — each calls `router.push` to the respective screen
- Wrap the entire loading state with `'...'` placeholders while async data resolves

**Why sixteenth:** The widget is the last piece — it references all four routes from step 17 and the hook from step 11. Adding it last ensures everything it depends on already exists.

---

### STEP 17 — Register new screens in `app/_layout.tsx`

**File:** `app/_layout.tsx` (modify)

Read the file first. Identify the pattern used for existing stack screens (exact prop names, option shapes, header back button style, etc.).

Add four `<Stack.Screen>` entries matching that exact pattern:
- `(stack)/mtdDeadlines` with title `'MTD Deadlines'`
- `(stack)/mtdQuarterlySummary` with title `'Quarterly Summary'`
- `(stack)/mtdAnnualEstimate` with title `'Annual Tax Estimate'`
- `(stack)/addMtdTransaction` with title `'Add MTD Record'`

Do not modify any existing `<Stack.Screen>` entry.

**Why seventeenth:** Routes must be registered before `MtdDashboardWidget`'s `router.push` calls will work at runtime. Register after all screen files exist so there are no dangling references.

---

### STEP 18 — Add `MtdDashboardWidget` to `app/(tabs)/home.tsx`

**File:** `app/(tabs)/home.tsx` (modify)

Read the file in full first to understand its layout structure.

Import `MtdDashboardWidget` from `../../components/MtdDashboardWidget`. Place it inside the main `ScrollView`, positioned after the existing header/greeting/summary area and before the invoices or charts section — it should feel like a first-class feature card, not an afterthought.

Do not modify any existing content. One import and one JSX element only.

**Why eighteenth:** The widget completes the home tab integration. Adding it after route registration ensures navigation works immediately.

---

### STEP 19 — Add MTD navigation link to `app/(tabs)/budget.tsx`

**File:** `app/(tabs)/budget.tsx` (modify)

Read the file in full first to match its layout and navigation style.

Add a navigation row or banner near the top of the budget screen content area. It should read something like "MTD Tax Records" with a short description ("Track income & expenses for HMRC") and a chevron/arrow icon, navigating to `/(stack)/addMtdTransaction` on press.

Style it to match the visual language of the existing budget screen — do not introduce new component patterns here. One import and one JSX element.

**Why nineteenth:** Gives a natural entry point to MTD from the budget tab, which is the closest conceptual neighbour. Low-risk change, last in the list.

---

### STEP 20 — Write tests

**Files:** `__tests__/utils/mtdDates.test.ts`, `__tests__/utils/mtdTaxCalc.test.ts`, `__tests__/hooks/useMtdData.test.ts`

Read any existing test files in `__tests__/` first to match the test structure, import style, describe/it naming convention, and mocking approach. The project uses `jest-expo` preset — mock `expo-sqlite` and Drizzle the same way existing tests mock them.

**`__tests__/utils/mtdDates.test.ts`** — tests for:
- `taxYearForDate` — test dates before/on/after 6 April boundary
- `quartersForTaxYear` — verify all 4 quarter dates and deadlines for a known year
- `quarterForDate` — test a date in each of the 4 quarters
- `daysUntil` — test past date (negative), today (0), future date (positive)
- `deadlineStatus` — test each of the 4 status branches
- `upcomingDeadlines` — verify it returns 8+ items for 2 years, sorted, filtered correctly

**`__tests__/utils/mtdTaxCalc.test.ts`** — tests for:
- `estimateTax` with zero income → all zeros
- `estimateTax` with income below personal allowance → no tax, no class 4 NI
- `estimateTax` with income in basic rate band → correct basic rate tax
- `estimateTax` with income above `basicRateThreshold` → higher rate band kicks in
- `estimateTax` class 2 NI threshold — below `ni2SmallEarningsException` → no class 2
- `projectFullYearTax` Q1 projection — verify multiplication factor
- `formatGBP` — verify UK currency formatting

**`__tests__/hooks/useMtdData.test.ts`** — tests for:
- Hook returns loading state initially
- Hook returns aggregates after DB call resolves (mock `db/mtdOperations.ts`)
- Hook calls `refreshCurrentYear` after `addTransaction`

**Why twentieth:** Tests are last because the pure utility functions (`mtdDates`, `mtdTaxCalc`) must be fully implemented before they can be tested. Tests validate the logic is correct and protect against future regressions when HMRC rates change.

---

## Data Flow Summary

```
User adds transaction
  addMtdTransaction screen
  → useMtdTransaction.addTransaction()
      → db/mtdOperations.addMtdTransaction()
          → quarterForDate(date) → auto-tags taxYear + quarter
          → inserts into mtdTransactions
      → db/mtdOperations.refreshCurrentYear()
          → aggregateQuarter() ×4 → upserts mtdQuarterlySummary ×4
          → estimateTax() → upserts mtdAnnualSummary

MtdDashboardWidget (home tab)
  → db/mtdOperations.aggregateQuarter(currentQ) → live figures
  → estimateTax() → quarterly estimate
  → useMtdDeadlines() → pure date computation, no DB

mtdDeadlines screen
  → useMtdDeadlines() → pure date computation, no DB

mtdQuarterlySummary screen
  → useMtdData({ taxYear, quarter }) → aggregateQuarter() live
  → estimateTax() → per-quarter estimate

mtdAnnualEstimate screen
  → aggregateQuarter() ×4 → full year totals
  → estimateTax() or projectFullYearTax() depending on completedQuarters count
```

---

## Critical Integration Points (Things Most Likely to Break)

**UUID generation** — use `utils/generateUuid.ts`, not `react-native-uuid` directly. If `generateUuid.ts` exports a function, call it. If it exports a constant, destructure it. Read the file.

**DB import path** — import `db` from `db/config.ts`, not from `db/index.ts` or anywhere else. Read `db/config.ts` to confirm the exact export name.

**Theme** — all new screens must consume `ThemeContext`. Do not hardcode colours that conflict with the existing dark/light theme. Read `utils/theme.ts` to understand what colour tokens are available.

**Migration timing** — the migration SQL is generated by `drizzle-kit generate` after schema edit, and applied by the existing `drizzle/migrations.js` runner on app launch. Do not manually write the SQL or try to run it outside of the migration runner.

**Test mocking** — `expo-sqlite` must be mocked in tests the same way existing tests mock it. Read existing test files before writing new ones. Do not assume a specific mock path — let the existing setup guide you.

**Zod schema location** — the project has `db/zodSchema.ts` for DB-related Zod schemas. Consider whether the MTD form validation Zod schema belongs there or inline in the screen. Match the pattern used by `addTransaction.tsx` form validation.

**`date-fns` version** — the project uses v4, which has breaking changes from v3. `parseISO`, `format`, and `differenceInCalendarDays` are the functions needed — confirm they exist in v4 by checking the import before using them.

---

## MTD Quarter Reference

| Quarter | Period start | Period end | Submission deadline |
|---------|-------------|------------|---------------------|
| Q1 | 6 April | 5 July | 7 August |
| Q2 | 6 July | 5 October | 7 November |
| Q3 | 6 October | 5 January (next year) | 7 February (next year) |
| Q4 | 6 January (next year) | 5 April (next year) | 7 May (next year) |

Final declaration: **31 January** of the year after the tax year ends plus one.
Tax year 2025-26 → final declaration by 31 January 2027.

MTD income thresholds:
- Over £50,000 → mandatory from **6 April 2026**
- Over £30,000 → mandatory from **6 April 2027**
- Over £20,000 → mandatory from **6 April 2028**

---

## VSCode Copilot / AI Prompt

Paste this entire prompt into your VSCode AI assistant (Copilot, Cursor, or similar). It covers all 20 steps in order. The AI will work through each step sequentially. **Do not skip steps — each one depends on the previous.**

---

```
You are implementing a Making Tax Digital (MTD) for Income Tax helper module into a fork of invoiceApp (github.com/MarekKabala1/invoiceApp). The fork has already been created and the current working branch is feature/mtd-income-tax. The codebase is identical to the upstream invoiceApp main branch — all MTD work is being built on top of it.

FORK CONTEXT:
- This is a fork, not a PR back to the original. You have full ownership of all new files.
- Do NOT remove or break any existing invoiceApp functionality. All MTD files are pure additions.
- Only four existing files receive edits: db/schema.ts (append only), app/_layout.tsx (add 4 screens), app/(tabs)/home.tsx (add widget), app/(tabs)/budget.tsx (add nav link).
- All other changes are new files in new locations.
- Commit message convention: prefix all MTD commits with [MTD] e.g. "[MTD] Add mtdDates utility"

TECH STACK (do not install new packages):
- Expo SDK 51, expo-router v3 with typed routes, React Native 0.74, TypeScript
- Drizzle ORM v0.33 with expo-sqlite v14 — schema at db/schema.ts, migrations at ./drizzle/, dialect sqlite, driver expo
- NativeWind v4 / Tailwind CSS v3 for all styling
- React Hook Form v7 + Zod v3 + @hookform/resolvers
- date-fns v4 (not v3 — confirm function names before use)
- react-native-uuid v2 — ALWAYS import via utils/generateUuid.ts (project wrapper)
- react-native-chart-kit + react-native-svg (already installed)
- @react-native-community/datetimepicker + @react-native-picker/picker (already installed)
- jest-expo + @types/jest for tests
- ThemeContext in context/ThemeContext.tsx — all new screens must consume this for colours
- No HMRC API calls, no authentication, no submission — local tracking only

ARCHITECTURE RULES (must match existing patterns):
1. Read every file listed in each step BEFORE writing code for that step
2. DB operations go in db/mtdOperations.ts — import db from db/config.ts
3. Screens never call DB operations directly — they use hooks
4. New hooks go in hooks/ folder — follow hooks/useBudgetData.ts and hooks/useTransaction.ts patterns
5. UUID: always use utils/generateUuid.ts
6. Categories/labels: always use utils/mtdCategories.ts
7. MTD types: always use types/mtd.ts
8. Theme colours: always consume ThemeContext, never hardcode colours

Implement the following 20 steps IN ORDER. Complete each step fully, including reading the referenced files, before moving to the next step.

---

STEP 1 — READ FIRST (no code to write yet).
Open and read each of these files in full before proceeding:
db/config.ts, db/queries.ts, db/invoiceOperations.ts, db/zodSchema.ts, db/schema.ts,
utils/categories.ts, utils/generateUuid.ts, utils/transactionCalculation.ts, utils/transactionOperations.ts,
context/ThemeContext.tsx, utils/theme.ts, hooks/useBudgetData.ts, hooks/useTransaction.ts,
types/index.ts, app/_layout.tsx, app/(tabs)/home.tsx, app/(tabs)/budget.tsx,
app/(stack)/addTransaction.tsx.
Also check for any existing __tests__/ folder — note the test file structure and mocking pattern.
After reading, confirm you understand: (a) how db is exported, (b) the hook return pattern, (c) how ThemeContext is consumed in screens, (d) how UUID is generated, (e) how existing tests mock expo-sqlite.

---

STEP 2 — Create types/mtd.ts (new file — do NOT modify types/index.ts).
Export:
- ExpenseCategory union: 'turnover' | 'costOfGoodsAllowable' | 'employeeCosts' | 'premisesRunningCosts' | 'maintenanceCosts' | 'advertisingCosts' | 'businessEntertainmentCosts' | 'interestOnBankLoans' | 'professionalFees' | 'depreciation' | 'otherAllowableExpenses' | 'otherDisallowableExpenses'
- EXPENSE_CATEGORIES: readonly const array of all 12 values
- ALLOWABLE_CATEGORIES: readonly const array of the 10 allowable ones (excludes businessEntertainmentCosts, otherDisallowableExpenses)
- TaxQuarter interface: { quarter: 1|2|3|4; taxYear: string; periodStart: string; periodEnd: string; submissionDeadline: string; label: string }
- TaxYear interface: { label: string; start: string; end: string; finalDeclarationDeadline: string; quarters: TaxQuarter[] }
- DeadlineStatus union: 'overdue' | 'urgent' | 'soon' | 'ok'
- DeadlineItem interface: { type: 'quarterly'|'final_declaration'; label: string; deadline: string; deadlineFormatted: string; daysUntil: number; status: DeadlineStatus; taxYear: string; quarter?: 1|2|3|4 }
- TaxRates interface: { personalAllowance: number; basicRateThreshold: number; higherRateThreshold: number; basicRate: number; higherRate: number; additionalRate: number; ni4LowerProfitsLimit: number; ni4UpperProfitsLimit: number; ni4LowerRate: number; ni4UpperRate: number; ni2WeeklyRate: number; ni2SmallEarningsException: number }
- TaxEstimate interface: { grossIncome: number; totalAllowableExpenses: number; netProfit: number; taxableProfit: number; basicRateTax: number; higherRateTax: number; additionalRateTax: number; totalIncomeTax: number; class2NI: number; class4NI: number; totalNI: number; totalTaxAndNI: number; effectiveRate: number; estimatedQuarterlyTax: number; rates: TaxRates }
- QuarterAggregates interface: one number field per ExpenseCategory key, plus totalAllowableExpenses: number and netProfit: number
- NewMtdTransaction interface: { date: string; description: string; amount: number; type: 'income'|'expense'; category: ExpenseCategory; receiptRef?: string; notes?: string }
- MtdTransactionStatus union: 'not_started' | 'in_progress' | 'ready' | 'submitted'
- MtdAnnualStatus union: 'in_progress' | 'ready' | 'filed'

---

STEP 3 — Create utils/mtdCategories.ts (new file — follow utils/categories.ts pattern).
Export:
- EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> with human-readable HMRC labels (turnover='Turnover / Sales', costOfGoodsAllowable='Cost of goods & materials', employeeCosts='Employee costs', premisesRunningCosts='Premises & running costs', maintenanceCosts='Repairs & maintenance', advertisingCosts='Advertising & marketing', businessEntertainmentCosts='Business entertainment (disallowable)', interestOnBankLoans='Bank interest & finance charges', professionalFees='Professional fees', depreciation='Depreciation / capital allowances', otherAllowableExpenses='Other allowable expenses', otherDisallowableExpenses='Other disallowable expenses')
- isAllowable(category: ExpenseCategory): boolean — true for all except businessEntertainmentCosts and otherDisallowableExpenses
- INCOME_CATEGORIES: ExpenseCategory[] containing just ['turnover']
- EXPENSE_ONLY_CATEGORIES: ExpenseCategory[] of the 11 non-income categories
- STATUS_DEADLINE_COLOR: Record<DeadlineStatus, string> — overdue='text-red-600', urgent='text-orange-500', soon='text-yellow-600', ok='text-green-600'. If utils/theme.ts defines colour token functions, use those instead of hardcoded Tailwind classes.
- STATUS_DEADLINE_DOT: Record<DeadlineStatus, string> — bg-red-500, bg-orange-400, bg-yellow-400, bg-green-500
- STATUS_DEADLINE_BADGE_BG: Record<DeadlineStatus, string> — bg-red-100, bg-orange-100, bg-yellow-50, bg-green-50
- STATUS_DEADLINE_BORDER: Record<DeadlineStatus, string> — border-red-300, border-orange-300, border-yellow-300, border-green-200
- STATUS_DEADLINE_LABEL: Record<DeadlineStatus, string> — OVERDUE, DUE SOON, UPCOMING, ON TRACK

---

STEP 4 — Create utils/mtdDates.ts (new file, pure TypeScript, no React Native).
Import TaxQuarter, TaxYear, DeadlineStatus, DeadlineItem from types/mtd.ts. Use date-fns v4 (format, parseISO, differenceInCalendarDays). Export:
- toISO(date: Date): string — format(date, 'yyyy-MM-dd') local time
- fromISO(s: string): Date — parseISO(s)
- taxYearForDate(date: Date): number — before 6 April = year-1, from 6 April = year
- taxYearLabel(startYear: number): string — e.g. '2025-26'
- currentTaxYearStart(): number
- quartersForTaxYear(startYear: number): TaxQuarter[] — Q1: 6Apr–5Jul/7Aug, Q2: 6Jul–5Oct/7Nov, Q3: 6Oct–5Jan(+1)/7Feb(+1), Q4: 6Jan(+1)–5Apr(+1)/7May(+1). All dates ISO strings.
- buildTaxYear(startYear: number): TaxYear — finalDeclarationDeadline = ${startYear+2}-01-31
- currentTaxYear(): TaxYear
- quarterForDate(date: Date): TaxQuarter — compare ISO date string against periodStart/periodEnd of each quarter
- daysUntil(isoDeadline: string): number — differenceInCalendarDays(parseISO(isoDeadline), startOfDay(new Date()))
- deadlineStatus(isoDeadline: string): DeadlineStatus — <0=overdue, <=14=urgent, <=30=soon, else ok
- formatDeadline(isoDeadline: string): string — format(parseISO(isoDeadline), 'd MMMM yyyy')
- upcomingDeadlines(lookAheadYears?: number): DeadlineItem[] — all quarterly + final declaration items for next N years (default 2), filtered daysUntil > -90, sorted by deadline asc

---

STEP 5 — Create utils/mtdTaxCalc.ts (new file, pure TypeScript).
Add comment at top: '// ESTIMATES ONLY — not official HMRC calculations. Update RATES_2025_26 each April.'
Check utils/getCurrencySymbol.ts first — if there is already a GBP formatter, use it for formatGBP instead of creating a new one.
Import TaxRates, TaxEstimate from types/mtd.ts. Export:
- RATES_2025_26: TaxRates = { personalAllowance: 12570, basicRateThreshold: 50270, higherRateThreshold: 125140, basicRate: 0.20, higherRate: 0.40, additionalRate: 0.45, ni4LowerProfitsLimit: 12570, ni4UpperProfitsLimit: 50270, ni4LowerRate: 0.06, ni4UpperRate: 0.02, ni2WeeklyRate: 3.45, ni2SmallEarningsException: 12570 }
- estimateTax(grossIncome, totalAllowableExpenses, rates? = RATES_2025_26): TaxEstimate — netProfit = max(0, grossIncome-expenses), taxableProfit = max(0, netProfit-personalAllowance), three IT bands, class2NI = rate*52 if netProfit>=threshold else 0, class4NI on profits between NI limits + above upper limit, totals, effectiveRate, estimatedQuarterlyTax
- projectFullYearTax(currentQuarter: 1|2|3|4, incomeToDate, expensesToDate, rates?): TaxEstimate — multiply both by (4/currentQuarter) then call estimateTax
- formatGBP(amount): string — Intl.NumberFormat en-GB GBP (or reuse existing helper)
- formatPercent(rate): string

---

STEP 6 — Extend db/schema.ts (append only — do NOT modify existing content).
Read the file first. Check the existing import from 'drizzle-orm/sqlite-core' — add 'real' and 'integer' to it if not already present.
Append three sqliteTable definitions:

mtdTransactions: id text PK, date text notNull, description text notNull, amount real notNull, type text notNull (income|expense), category text notNull, taxYear text notNull, quarter integer notNull, receiptRef text nullable, notes text nullable, createdAt text notNull.

mtdQuarterlySummary: id text PK, taxYear text notNull, quarter integer notNull, periodStart text notNull, periodEnd text notNull, submissionDeadline text notNull, totalTurnover real notNull default(0), costOfGoodsAllowable real notNull default(0), employeeCosts real notNull default(0), premisesRunningCosts real notNull default(0), maintenanceCosts real notNull default(0), advertisingCosts real notNull default(0), businessEntertainmentCosts real notNull default(0), interestOnBankLoans real notNull default(0), professionalFees real notNull default(0), depreciation real notNull default(0), otherAllowableExpenses real notNull default(0), otherDisallowableExpenses real notNull default(0), totalAllowableExpenses real notNull default(0), netProfit real notNull default(0), status text notNull default('not_started'), lastCalculatedAt text nullable, updatedAt text notNull. Add uniqueIndex on (taxYear, quarter).

mtdAnnualSummary: id text PK, taxYear text notNull unique, finalDeclarationDeadline text notNull, totalTurnover real notNull default(0), totalAllowableExpenses real notNull default(0), netProfit real notNull default(0), estimatedTaxableProfit real notNull default(0), estimatedIncomeTax real notNull default(0), estimatedNI real notNull default(0), estimatedTotalTax real notNull default(0), personalAllowanceUsed real notNull default(12570), status text notNull default('in_progress'), updatedAt text notNull.

Export all three table constants.

---

STEP 7 — Generate database migration.
Run: npx drizzle-kit generate
Commit the generated SQL file in ./drizzle/. Do not manually edit it.

---

STEP 8 — Create db/mtdOperations.ts (new file — follow db/invoiceOperations.ts and db/queries.ts patterns).
Import db from db/config.ts (read config.ts first to confirm exact export). Import tables from db/schema.ts. Import eq, and from drizzle-orm. Import date/quarter utils from utils/mtdDates.ts. Import estimateTax, RATES_2025_26 from utils/mtdTaxCalc.ts. Import UUID from utils/generateUuid.ts. Import types from types/mtd.ts.
Export:
- addMtdTransaction(tx: NewMtdTransaction): Promise<void> — derive taxYear+quarter via quarterForDate(fromISO(tx.date)), insert with new UUID and createdAt=toISO(new Date())
- getMtdTransactions(taxYear: string, quarter?: number): Promise<array> — select filtered by taxYear, optionally quarter, order by date desc
- deleteMtdTransaction(id: string): Promise<void>
- aggregateQuarter(taxYear: string, quarter: 1|2|3|4): Promise<QuarterAggregates> — sum all transactions by category, compute totalAllowableExpenses (10 allowable only), netProfit = turnover - totalAllowableExpenses
- refreshQuarterlySummary(taxYear: string, quarter: 1|2|3|4): Promise<void> — aggregate then upsert
- getQuarterlySummaries(taxYear: string): Promise<array>
- refreshAnnualSummary(taxYear: string): Promise<void> — aggregate all 4 quarters, estimateTax, upsert with finalDeclarationDeadline from buildTaxYear
- getAnnualSummary(taxYear: string): Promise<row | null>
- refreshCurrentYear(): Promise<void> — refresh all 4 quarters then annual

---

STEP 9 — Create hooks/useMtdTransaction.ts (new file — follow hooks/useTransaction.ts pattern).
Read hooks/useTransaction.ts first. Export useMtdTransaction returning { addTransaction(tx: NewMtdTransaction): Promise<void>, deleteTransaction(id: string): Promise<void>, isLoading: boolean, error: string | null }. Calls addMtdTransaction/deleteMtdTransaction then refreshCurrentYear. Manages loading/error state.

---

STEP 10 — Create hooks/useMtdData.ts (new file — follow hooks/useBudgetData.ts pattern).
Read hooks/useBudgetData.ts first. Accept { taxYear: string, quarter: 1|2|3|4 }. Return { aggregates: QuarterAggregates | null, annualSummary: row | null, isLoading: boolean, error: string | null, refresh(): Promise<void> }. Calls aggregateQuarter + getAnnualSummary on mount and on input change.

---

STEP 11 — Create hooks/useMtdDeadlines.ts (new file).
No DB calls. Accept lookAheadYears?: number (default 2). Return { deadlines: DeadlineItem[], overdue: DeadlineItem[], urgent: DeadlineItem[], upcoming: DeadlineItem[], nextDeadline: DeadlineItem | undefined }. Use useMemo for computation.

---

STEP 12 — Create app/(stack)/addMtdTransaction.tsx (new screen).
Read app/(stack)/addTransaction.tsx and context/ThemeContext.tsx first. Use useMtdTransaction hook. react-hook-form + zod. Fields: income/expense toggle, date (datetimepicker, display DD/MM/YYYY, store YYYY-MM-DD, show quarter helper text below via quarterForDate), amount (positive number), description (required), category (native Picker — turnover only for income; 11 expense categories for expense with disabled separator between allowable/disallowable groups), notes (optional), receiptRef (optional). On success: alert 'Saved to Q{n} {taxYear}', router.back(). ThemeContext for all colours.

---

STEP 13 — Create app/(stack)/mtdDeadlines.tsx (new screen).
Read context/ThemeContext.tsx first. Use useMtdDeadlines(). Three sections: Overdue / Due within 14 days / Upcoming (only render if items exist). Each card: type pill, urgency badge (STATUS_DEADLINE_LABEL + STATUS_DEADLINE_COLOR), label, tax year, formatted deadline, days count (STATUS_DEADLINE_COLOR). Card border from STATUS_DEADLINE_BORDER. GOV.UK link at bottom. ThemeContext for colours.

---

STEP 14 — Create app/(stack)/mtdQuarterlySummary.tsx (new screen).
Read app/(tabs)/charts.tsx and context/ThemeContext.tsx first. Use useMtdData. Horizontal Q1-Q4 tab row. Period info card. ActivityIndicator while loading. Income card (turnover row). Allowable expenses card (per-HMRC-category rows, dim zeros, total row). Disallowable card (entertainment + other, with note). Net profit row (green/red). Quarterly tax estimate card (estimateTax on quarter figures, IT + NI + total + disclaimer). Header button to addMtdTransaction. ThemeContext.

---

STEP 15 — Create app/(stack)/mtdAnnualEstimate.tsx (new screen).
Read app/(tabs)/charts.tsx first. Aggregate all 4 quarters. 0 quarters = empty state. 1-3 quarters = projectFullYearTax + amber banner. 4 quarters = estimateTax. Sections: Income & Profit card, Tax Band Bar (react-native-svg horizontal segmented bar: personal allowance=green, basic=blue, higher=purple, with legend, only if netProfit > 0), Income Tax card (per-band rows, hide higher/additional if not reached), NI card (class2 + class4 + total), Summary card (solid accent background from ThemeContext/theme.ts — totalTaxAndNI large + effective rate + quarterly set-aside), Key dates table (4 quarters + final declaration), Disclaimer card (amber) with GOV.UK link.

---

STEP 16 — Create components/MtdDashboardWidget.tsx (new component).
Read components/BaseCard.tsx and context/ThemeContext.tsx first. No props. On mount: aggregateQuarter(currentTaxYear, currentQuarter), estimateTax on result, useMtdDeadlines(1). Card: header (MTD for Income Tax + tax year badge + current quarter label), two metric tiles (net profit Q{n} + est. quarterly tax, show '...' while loading), next deadline row (dot + label + days using STATUS_DEADLINE_COLOR), four quick-nav buttons (Deadlines / Quarters / Add record / Tax est. — router.push to each screen). ThemeContext for all colours.

---

STEP 17 — Modify app/_layout.tsx (read file first, add 4 Stack.Screen entries only).
Match the exact pattern used for existing screens. Add:
- (stack)/mtdDeadlines, title: 'MTD Deadlines'
- (stack)/mtdQuarterlySummary, title: 'Quarterly Summary'
- (stack)/mtdAnnualEstimate, title: 'Annual Tax Estimate'
- (stack)/addMtdTransaction, title: 'Add MTD Record'
Do not touch anything else.

---

STEP 18 — Modify app/(tabs)/home.tsx (read file first).
Import MtdDashboardWidget from ../../components/MtdDashboardWidget. Add <MtdDashboardWidget /> inside the main ScrollView, after the header/summary section and before the invoice/chart section. One import, one JSX element. Do not modify anything else.

---

STEP 19 — Modify app/(tabs)/budget.tsx (read file first).
Add a navigation row/banner near the top reading 'MTD Tax Records' with short description and chevron, navigating to /(stack)/addMtdTransaction. Match the visual language of the existing budget screen. Do not modify anything else.

---

STEP 20 — Write tests (read existing test files first to match patterns).

__tests__/utils/mtdDates.test.ts:
- taxYearForDate: test 5 April (before), 6 April (on), 7 April (after), January (mid-year)
- quartersForTaxYear(2025): verify all 4 quarter periodStart, periodEnd, submissionDeadline values
- quarterForDate: test one date per quarter
- daysUntil: test yesterday (-1), today (0), tomorrow (1)
- deadlineStatus: test each of the 4 status boundary values
- upcomingDeadlines(2): verify >=8 items, sorted, no items older than 90 days

__tests__/utils/mtdTaxCalc.test.ts:
- estimateTax(0, 0): all zeros
- estimateTax(10000, 0): below personal allowance, no tax, no class4, no class2
- estimateTax(20000, 0): basic rate applies, verify basicRateTax = (20000-12570)*0.20
- estimateTax(60000, 0): higher rate band applies
- estimateTax(12570, 0): exactly at class2 threshold — class2NI should be > 0
- estimateTax(12569, 0): just below class2 threshold — class2NI = 0
- projectFullYearTax(1, 5000, 1000): verify result equals estimateTax(20000, 4000)
- formatGBP(1234.5): verify '£1,234.50'

__tests__/hooks/useMtdData.test.ts (mock db/mtdOperations.ts):
- Returns isLoading: true initially
- Returns aggregates after mock resolves
- Calls aggregateQuarter with correct taxYear and quarter
- refresh() re-calls aggregateQuarter

---

After all 20 steps are complete, verify:
1. npx tsc --noEmit passes with zero errors
2. npm test passes — all mtdDates, mtdTaxCalc, and useMtdData tests pass
3. The app builds without errors
4. All four new screens are reachable from the MtdDashboardWidget on the home tab
5. Adding a transaction via addMtdTransaction shows the correct quarter in the confirmation alert
6. The deadline screen shows correct Q1–Q4 dates for the current tax year
7. The annual estimate screen shows a projection banner when fewer than 4 quarters have data
8. Light/dark theme toggle works correctly on all four new screens
```