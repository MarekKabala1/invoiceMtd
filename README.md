# invoiceMtd

A Making Tax Digital (MTD) for Income Tax helper module built on top of [invoiceApp](https://github.com/MarekKabala1/invoiceApp).

## Features

- **Quarterly Expense Tracking** - Track income and expenses against HMRC categories
- **Deadline Management** - Never miss a quarterly submission deadline
- **Tax Estimation** - Real-time tax calculations based on current UK rates (2025-26)
- **Annual Summary** - Full-year tax projection with tax band visualization

## Tech Stack

- **Framework**: Expo SDK 51, React Native 0.74, expo-router v3
- **Language**: TypeScript (strict mode)
- **Database**: Drizzle ORM v0.33 + expo-sqlite v14
- **Styling**: NativeWind v4 / Tailwind CSS v3
- **Forms**: React Hook Form v7 + Zod v3
- **Testing**: jest-expo, @testing-library/react-native

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Type checking
npx tsc --noEmit

# Run tests
npm test
```

## Project Structure

```
├── app/                    # expo-router pages
├── components/             # Reusable UI components
├── context/                # React contexts (InvoiceContext, ThemeContext)
├── db/                     # Database layer (Drizzle ORM)
├── hooks/                  # Custom React hooks
├── utils/                  # Pure utility functions
├── types/                  # TypeScript type definitions
├── templates/              # PDF/email HTML templates
└── drizzle/                # Generated migrations
```

## Architecture

- **Hooks Pattern**: Screens use hooks, never call DB operations directly
- **ThemeContext**: All colors consumed via context, never hardcoded
- **UUID Generation**: Always via `utils/generateUuid.ts`

## License

MIT
