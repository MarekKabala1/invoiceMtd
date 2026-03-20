import { ExpenseCategory, DeadlineStatus } from '@/types/mtd';

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  turnover: 'Turnover / Sales',
  costOfGoodsAllowable: 'Cost of goods & materials',
  employeeCosts: 'Employee costs',
  premisesRunningCosts: 'Premises & running costs',
  maintenanceCosts: 'Repairs & maintenance',
  advertisingCosts: 'Advertising & marketing',
  businessEntertainmentCosts: 'Business entertainment (disallowable)',
  interestOnBankLoans: 'Bank interest & finance charges',
  professionalFees: 'Professional fees',
  depreciation: 'Depreciation / capital allowances',
  otherAllowableExpenses: 'Other allowable expenses',
  otherDisallowableExpenses: 'Other disallowable expenses',
};

export const isAllowable = (category: ExpenseCategory): boolean => {
  return category !== 'businessEntertainmentCosts' && category !== 'otherDisallowableExpenses';
};

export const INCOME_CATEGORIES: ExpenseCategory[] = ['turnover'];

export const EXPENSE_ONLY_CATEGORIES: ExpenseCategory[] = [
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
];

export const STATUS_DEADLINE_COLOR: Record<DeadlineStatus, string> = {
  overdue: 'text-red-600',
  urgent: 'text-orange-500',
  soon: 'text-yellow-600',
  ok: 'text-green-600',
};

export const STATUS_DEADLINE_DOT: Record<DeadlineStatus, string> = {
  overdue: 'bg-red-500',
  urgent: 'bg-orange-400',
  soon: 'bg-yellow-400',
  ok: 'bg-green-500',
};

export const STATUS_DEADLINE_BADGE_BG: Record<DeadlineStatus, string> = {
  overdue: 'bg-red-100',
  urgent: 'bg-orange-100',
  soon: 'bg-yellow-50',
  ok: 'bg-green-50',
};

export const STATUS_DEADLINE_BORDER: Record<DeadlineStatus, string> = {
  overdue: 'border-red-300',
  urgent: 'border-orange-300',
  soon: 'border-yellow-300',
  ok: 'border-green-200',
};

export const STATUS_DEADLINE_LABEL: Record<DeadlineStatus, string> = {
  overdue: 'OVERDUE',
  urgent: 'DUE SOON',
  soon: 'UPCOMING',
  ok: 'ON TRACK',
};
