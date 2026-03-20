# Issue: InvoiceApp Codebase Not Found

## Problem Description
The `planing.md` file references multiple files and directories that should exist in the invoiceApp codebase, but the current working directory `/Users/marekkabala/Dev/invoiceMtd` only contains the `planing.md` file itself.

## Missing Files Referenced in planing.md
The planing.md references these files that do not exist:
- `db/config.ts` - Database configuration
- `db/schema.ts` - Drizzle schema definitions
- `db/invoiceOperations.ts` - Invoice DB operations
- `hooks/useTransaction.ts` - Transaction hook pattern
- `hooks/useBudgetData.ts` - Budget data hook pattern
- `context/ThemeContext.tsx` - Theme context
- `utils/generateUuid.ts` - UUID generation utility
- `components/BaseCard.tsx` - Base card component
- `app/_layout.tsx` - App layout with screen registrations
- And many other files...

## Root Cause
The invoiceApp repository (`https://github.com/MarekKabala1/invoiceApp`) has not been cloned or set up in this directory. The planing.md was created to outline the MTD implementation plan, but the actual codebase is missing.

## Solution Required
The user needs to:

1. **Clone the original invoiceApp repository:**
   ```bash
   git clone https://github.com/MarekKabala1/invoiceApp.git .
   ```

2. **Or create the fork and clone:**
   ```bash
   # First fork on GitHub, then:
   git clone https://github.com/YOUR_USERNAME/invoiceApp-mtd.git .
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Verify the app boots:**
   ```bash
   npx expo start
   ```

## Impact on MTD Implementation
Without the actual codebase, the following steps from planing.md cannot be executed:
- Step 1 (Read existing files to understand patterns)
- Step 6 (Extend db/schema.ts - needs existing schema)
- Step 17-19 (Modify existing files)
- Step 20 (Write tests - needs existing test structure)

The AGENTS.md file I created is based on the patterns described in planing.md, but the actual implementation requires the invoiceApp codebase to be present.

## Recommendation
Before proceeding with MTD implementation, the user should:
1. Set up the invoiceApp codebase as described above
2. Verify all referenced files exist
3. Run the existing tests to ensure the setup is correct
4. Then begin implementing the MTD features according to planing.md steps
