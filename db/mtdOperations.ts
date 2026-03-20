import { db } from '@/db/config';
import { mtdTransactions, mtdQuarterlySummary, mtdAnnualSummary } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { quarterForDate, toISO, buildTaxYear, currentTaxYearStart, taxYearLabel } from '@/utils/mtdDates';
import { estimateTax, RATES_2025_26 } from '@/utils/mtdTaxCalc';
import { generateId } from '@/utils/generateUuid';
import { NewMtdTransaction, QuarterAggregates, ExpenseCategory, ALLOWABLE_CATEGORIES } from '@/types/mtd';

export type MtdTransactionRow = typeof mtdTransactions.$inferSelect;
export type MtdQuarterlySummaryRow = typeof mtdQuarterlySummary.$inferSelect;
export type MtdAnnualSummaryRow = typeof mtdAnnualSummary.$inferSelect;

export const addMtdTransaction = async (tx: NewMtdTransaction): Promise<void> => {
  const id = await generateId();
  const taxQuarter = quarterForDate(new Date(tx.date));
  const taxYear = taxQuarter.taxYear;
  const quarter = taxQuarter.quarter;

  await db.insert(mtdTransactions).values({
    id,
    date: tx.date,
    description: tx.description,
    amount: tx.amount,
    type: tx.type,
    category: tx.category,
    taxYear,
    quarter,
    receiptRef: tx.receiptRef || null,
    notes: tx.notes || null,
    createdAt: toISO(new Date()),
  });
};

export const getMtdTransactions = async (
  taxYear: string,
  quarter?: number
): Promise<MtdTransactionRow[]> => {
  if (quarter) {
    return db
      .select()
      .from(mtdTransactions)
      .where(
        and(
          eq(mtdTransactions.taxYear, taxYear),
          eq(mtdTransactions.quarter, quarter)
        )
      )
      .orderBy(mtdTransactions.date);
  }

  return db
    .select()
    .from(mtdTransactions)
    .where(eq(mtdTransactions.taxYear, taxYear))
    .orderBy(mtdTransactions.date);
};

export const deleteMtdTransaction = async (id: string): Promise<void> => {
  await db.delete(mtdTransactions).where(eq(mtdTransactions.id, id));
};

export const aggregateQuarter = async (
  taxYear: string,
  quarter: 1 | 2 | 3 | 4
): Promise<QuarterAggregates> => {
  const transactions = await getMtdTransactions(taxYear, quarter);

  const aggregates: QuarterAggregates = {
    turnover: 0,
    costOfGoodsAllowable: 0,
    employeeCosts: 0,
    premisesRunningCosts: 0,
    maintenanceCosts: 0,
    advertisingCosts: 0,
    businessEntertainmentCosts: 0,
    interestOnBankLoans: 0,
    professionalFees: 0,
    depreciation: 0,
    otherAllowableExpenses: 0,
    otherDisallowableExpenses: 0,
    totalAllowableExpenses: 0,
    netProfit: 0,
  };

  for (const tx of transactions) {
    const category = tx.category as ExpenseCategory;

    if (tx.type === 'income' && tx.category === 'turnover') {
      aggregates.turnover += tx.amount;
    } else if (tx.type === 'expense' && category in aggregates) {
      aggregates[category] = Math.abs(tx.amount);
    }
  }

  let totalAllowable = 0;
  for (const cat of ALLOWABLE_CATEGORIES) {
    if (cat !== 'turnover') {
      totalAllowable += aggregates[cat];
    }
  }
  aggregates.totalAllowableExpenses = totalAllowable;
  aggregates.netProfit = aggregates.turnover - totalAllowable;

  return aggregates;
};

export const refreshQuarterlySummary = async (
  taxYear: string,
  quarter: 1 | 2 | 3 | 4
): Promise<void> => {
  const aggregates = await aggregateQuarter(taxYear, quarter);
  const taxQuarters = buildTaxYear(parseInt(taxYear.slice(0, 4))).quarters;
  const quarterInfo = taxQuarters.find((q) => q.quarter === quarter);

  if (!quarterInfo) return;

  const existing = await db
    .select()
    .from(mtdQuarterlySummary)
    .where(
      and(
        eq(mtdQuarterlySummary.taxYear, taxYear),
        eq(mtdQuarterlySummary.quarter, quarter)
      )
    );

  const now = toISO(new Date());

  if (existing.length > 0) {
    await db
      .update(mtdQuarterlySummary)
      .set({
        totalTurnover: aggregates.turnover,
        costOfGoodsAllowable: aggregates.costOfGoodsAllowable,
        employeeCosts: aggregates.employeeCosts,
        premisesRunningCosts: aggregates.premisesRunningCosts,
        maintenanceCosts: aggregates.maintenanceCosts,
        advertisingCosts: aggregates.advertisingCosts,
        businessEntertainmentCosts: aggregates.businessEntertainmentCosts,
        interestOnBankLoans: aggregates.interestOnBankLoans,
        professionalFees: aggregates.professionalFees,
        depreciation: aggregates.depreciation,
        otherAllowableExpenses: aggregates.otherAllowableExpenses,
        otherDisallowableExpenses: aggregates.otherDisallowableExpenses,
        totalAllowableExpenses: aggregates.totalAllowableExpenses,
        netProfit: aggregates.netProfit,
        lastCalculatedAt: now,
        updatedAt: now,
      })
      .where(eq(mtdQuarterlySummary.id, existing[0].id));
  } else {
    const id = await generateId();
    await db.insert(mtdQuarterlySummary).values({
      id,
      taxYear,
      quarter,
      periodStart: quarterInfo.periodStart,
      periodEnd: quarterInfo.periodEnd,
      submissionDeadline: quarterInfo.submissionDeadline,
      totalTurnover: aggregates.turnover,
      costOfGoodsAllowable: aggregates.costOfGoodsAllowable,
      employeeCosts: aggregates.employeeCosts,
      premisesRunningCosts: aggregates.premisesRunningCosts,
      maintenanceCosts: aggregates.maintenanceCosts,
      advertisingCosts: aggregates.advertisingCosts,
      businessEntertainmentCosts: aggregates.businessEntertainmentCosts,
      interestOnBankLoans: aggregates.interestOnBankLoans,
      professionalFees: aggregates.professionalFees,
      depreciation: aggregates.depreciation,
      otherAllowableExpenses: aggregates.otherAllowableExpenses,
      otherDisallowableExpenses: aggregates.otherDisallowableExpenses,
      totalAllowableExpenses: aggregates.totalAllowableExpenses,
      netProfit: aggregates.netProfit,
      status: 'in_progress',
      lastCalculatedAt: now,
      updatedAt: now,
    });
  }
};

export const getQuarterlySummaries = async (
  taxYear: string
): Promise<MtdQuarterlySummaryRow[]> => {
  return db
    .select()
    .from(mtdQuarterlySummary)
    .where(eq(mtdQuarterlySummary.taxYear, taxYear))
    .orderBy(mtdQuarterlySummary.quarter);
};

export const refreshAnnualSummary = async (taxYear: string): Promise<void> => {
  const startYear = parseInt(taxYear.slice(0, 4));
  const taxYearData = buildTaxYear(startYear);

  let totalTurnover = 0;
  let totalAllowableExpenses = 0;

  for (let q = 1; q <= 4; q++) {
    const aggregates = await aggregateQuarter(taxYear, q as 1 | 2 | 3 | 4);
    totalTurnover += aggregates.turnover;
    totalAllowableExpenses += aggregates.totalAllowableExpenses;
  }

  const estimate = estimateTax(totalTurnover, totalAllowableExpenses, RATES_2025_26);

  const existing = await db
    .select()
    .from(mtdAnnualSummary)
    .where(eq(mtdAnnualSummary.taxYear, taxYear));

  const now = toISO(new Date());

  if (existing.length > 0) {
    await db
      .update(mtdAnnualSummary)
      .set({
        totalTurnover,
        totalAllowableExpenses,
        netProfit: estimate.netProfit,
        estimatedTaxableProfit: estimate.taxableProfit,
        estimatedIncomeTax: estimate.totalIncomeTax,
        estimatedNI: estimate.totalNI,
        estimatedTotalTax: estimate.totalTaxAndNI,
        personalAllowanceUsed: RATES_2025_26.personalAllowance,
        updatedAt: now,
      })
      .where(eq(mtdAnnualSummary.id, existing[0].id));
  } else {
    const id = await generateId();
    await db.insert(mtdAnnualSummary).values({
      id,
      taxYear,
      finalDeclarationDeadline: taxYearData.finalDeclarationDeadline,
      totalTurnover,
      totalAllowableExpenses,
      netProfit: estimate.netProfit,
      estimatedTaxableProfit: estimate.taxableProfit,
      estimatedIncomeTax: estimate.totalIncomeTax,
      estimatedNI: estimate.totalNI,
      estimatedTotalTax: estimate.totalTaxAndNI,
      personalAllowanceUsed: RATES_2025_26.personalAllowance,
      status: 'in_progress',
      updatedAt: now,
    });
  }
};

export const getAnnualSummary = async (
  taxYear: string
): Promise<MtdAnnualSummaryRow | null> => {
  const result = await db
    .select()
    .from(mtdAnnualSummary)
    .where(eq(mtdAnnualSummary.taxYear, taxYear));

  return result.length > 0 ? result[0] : null;
};

export const refreshCurrentYear = async (): Promise<void> => {
  const taxYearStart = currentTaxYearStart();
  const taxYear = taxYearLabel(taxYearStart);

  for (let q = 1; q <= 4; q++) {
    await refreshQuarterlySummary(taxYear, q as 1 | 2 | 3 | 4);
  }

  await refreshAnnualSummary(taxYear);
};
