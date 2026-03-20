// ESTIMATES ONLY - not official HMRC calculations. Update RATES_2025_26 each April.

import { TaxRates, TaxEstimate } from '@/types/mtd';

export const RATES_2025_26: TaxRates = {
  personalAllowance: 12570,
  basicRateThreshold: 50270,
  higherRateThreshold: 125140,
  basicRate: 0.20,
  higherRate: 0.40,
  additionalRate: 0.45,
  ni4LowerProfitsLimit: 12570,
  ni4UpperProfitsLimit: 50270,
  ni4LowerRate: 0.06,
  ni4UpperRate: 0.02,
  ni2WeeklyRate: 3.45,
  ni2SmallEarningsException: 12570,
};

export const estimateTax = (
  grossIncome: number,
  totalAllowableExpenses: number,
  rates: TaxRates = RATES_2025_26
): TaxEstimate => {
  const netProfit = Math.max(0, grossIncome - totalAllowableExpenses);
  const taxableProfit = Math.max(0, netProfit - rates.personalAllowance);

  const basicRateBand = rates.basicRateThreshold - rates.personalAllowance;
  const higherRateBand = rates.higherRateThreshold - rates.basicRateThreshold;

  let basicRateTax = 0;
  let higherRateTax = 0;
  let additionalRateTax = 0;

  if (taxableProfit <= basicRateBand) {
    basicRateTax = taxableProfit * rates.basicRate;
  } else if (taxableProfit <= basicRateBand + higherRateBand) {
    basicRateTax = basicRateBand * rates.basicRate;
    higherRateTax = (taxableProfit - basicRateBand) * rates.higherRate;
  } else {
    basicRateTax = basicRateBand * rates.basicRate;
    higherRateTax = higherRateBand * rates.higherRate;
    additionalRateTax = (taxableProfit - basicRateBand - higherRateBand) * rates.additionalRate;
  }

  const totalIncomeTax = basicRateTax + higherRateTax + additionalRateTax;

  const class2NI = netProfit >= rates.ni2SmallEarningsException
    ? rates.ni2WeeklyRate * 52
    : 0;

  let class4NI = 0;
  if (netProfit > rates.ni4LowerProfitsLimit) {
    const lowerProfits = Math.min(netProfit, rates.ni4UpperProfitsLimit) - rates.ni4LowerProfitsLimit;
    class4NI = lowerProfits * rates.ni4LowerRate;

    if (netProfit > rates.ni4UpperProfitsLimit) {
      class4NI += (netProfit - rates.ni4UpperProfitsLimit) * rates.ni4UpperRate;
    }
  }

  const totalNI = class2NI + class4NI;
  const totalTaxAndNI = totalIncomeTax + totalNI;
  const effectiveRate = grossIncome > 0 ? totalTaxAndNI / grossIncome : 0;
  const estimatedQuarterlyTax = totalTaxAndNI / 4;

  return {
    grossIncome,
    totalAllowableExpenses,
    netProfit,
    taxableProfit,
    basicRateTax,
    higherRateTax,
    additionalRateTax,
    totalIncomeTax,
    class2NI,
    class4NI,
    totalNI,
    totalTaxAndNI,
    effectiveRate,
    estimatedQuarterlyTax,
    rates,
  };
};

export const projectFullYearTax = (
  currentQuarter: 1 | 2 | 3 | 4,
  incomeToDate: number,
  expensesToDate: number,
  rates: TaxRates = RATES_2025_26
): TaxEstimate => {
  const projectedIncome = incomeToDate * (4 / currentQuarter);
  const projectedExpenses = expensesToDate * (4 / currentQuarter);
  return estimateTax(projectedIncome, projectedExpenses, rates);
};

export const formatGBP = (amount: number): string => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatPercent = (rate: number): string => {
  return `${(rate * 100).toFixed(1)}%`;
};
