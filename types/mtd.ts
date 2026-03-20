// MTD for Income Tax - Type Definitions

export type ExpenseCategory =
  | 'turnover'
  | 'costOfGoodsAllowable'
  | 'employeeCosts'
  | 'premisesRunningCosts'
  | 'maintenanceCosts'
  | 'advertisingCosts'
  | 'businessEntertainmentCosts'
  | 'interestOnBankLoans'
  | 'professionalFees'
  | 'depreciation'
  | 'otherAllowableExpenses'
  | 'otherDisallowableExpenses';

export const EXPENSE_CATEGORIES = [
  'turnover',
  'costOfGoodsAllowable',
  'employeeCosts',
  'premisesRunningCosts',
  'maintenanceCosts',
  'advertisingCosts',
  'businessEntertainmentCosts',
  'interestOnBankLoans',
  'professionalFees',
  'depreciation',
  'otherAllowableExpenses',
  'otherDisallowableExpenses',
] as const;

export const ALLOWABLE_CATEGORIES = [
  'turnover',
  'costOfGoodsAllowable',
  'employeeCosts',
  'premisesRunningCosts',
  'maintenanceCosts',
  'advertisingCosts',
  'interestOnBankLoans',
  'professionalFees',
  'depreciation',
  'otherAllowableExpenses',
] as const;

export interface TaxQuarter {
  quarter: 1 | 2 | 3 | 4;
  taxYear: string;
  periodStart: string;
  periodEnd: string;
  submissionDeadline: string;
  label: string;
}

export interface TaxYear {
  label: string;
  start: string;
  end: string;
  finalDeclarationDeadline: string;
  quarters: TaxQuarter[];
}

export type DeadlineStatus = 'overdue' | 'urgent' | 'soon' | 'ok';

export interface DeadlineItem {
  type: 'quarterly' | 'final_declaration';
  label: string;
  deadline: string;
  deadlineFormatted: string;
  daysUntil: number;
  status: DeadlineStatus;
  taxYear: string;
  quarter?: 1 | 2 | 3 | 4;
}

export interface TaxRates {
  personalAllowance: number;
  basicRateThreshold: number;
  higherRateThreshold: number;
  basicRate: number;
  higherRate: number;
  additionalRate: number;
  ni4LowerProfitsLimit: number;
  ni4UpperProfitsLimit: number;
  ni4LowerRate: number;
  ni4UpperRate: number;
  ni2WeeklyRate: number;
  ni2SmallEarningsException: number;
}

export interface TaxEstimate {
  grossIncome: number;
  totalAllowableExpenses: number;
  netProfit: number;
  taxableProfit: number;
  basicRateTax: number;
  higherRateTax: number;
  additionalRateTax: number;
  totalIncomeTax: number;
  class2NI: number;
  class4NI: number;
  totalNI: number;
  totalTaxAndNI: number;
  effectiveRate: number;
  estimatedQuarterlyTax: number;
  rates: TaxRates;
}

export interface QuarterAggregates {
  turnover: number;
  costOfGoodsAllowable: number;
  employeeCosts: number;
  premisesRunningCosts: number;
  maintenanceCosts: number;
  advertisingCosts: number;
  businessEntertainmentCosts: number;
  interestOnBankLoans: number;
  professionalFees: number;
  depreciation: number;
  otherAllowableExpenses: number;
  otherDisallowableExpenses: number;
  totalAllowableExpenses: number;
  netProfit: number;
}

export interface NewMtdTransaction {
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: ExpenseCategory;
  receiptRef?: string;
  notes?: string;
}

export type MtdTransactionStatus = 'not_started' | 'in_progress' | 'ready' | 'submitted';
export type MtdAnnualStatus = 'in_progress' | 'ready' | 'filed';
