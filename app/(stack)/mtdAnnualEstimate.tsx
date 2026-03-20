import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Linking } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { aggregateQuarter } from '@/db/mtdOperations';
import { currentTaxYear, quarterForDate, formatDeadline } from '@/utils/mtdDates';
import { estimateTax, projectFullYearTax, RATES_2025_26, formatGBP, formatPercent } from '@/utils/mtdTaxCalc';
import BaseCard from '@/components/BaseCard';

const MtdAnnualEstimate: React.FC = () => {
  const { colors } = useTheme();
  const taxYear = currentTaxYear();
  const currentQuarter = quarterForDate(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [quarterData, setQuarterData] = useState<any[]>([]);
  const [taxEstimate, setTaxEstimate] = useState<any>(null);

  useEffect(() => {
    loadQuarterData();
  }, []);

  const loadQuarterData = async () => {
    setIsLoading(true);
    try {
      const quarters = [];
      let totalIncome = 0;
      let totalExpenses = 0;
      let quartersWithData = 0;

      for (let q = 1; q <= 4; q++) {
        const data = await aggregateQuarter(taxYear.label, q as 1 | 2 | 3 | 4);
        quarters.push(data);
        totalIncome += data.turnover;
        totalExpenses += data.totalAllowableExpenses;
        if (data.turnover > 0 || data.totalAllowableExpenses > 0) {
          quartersWithData++;
        }
      }

      setQuarterData(quarters);

      if (quartersWithData === 0) {
        setTaxEstimate(null);
      } else if (quartersWithData < 4) {
        setTaxEstimate(projectFullYearTax(
          currentQuarter.quarter as 1 | 2 | 3 | 4,
          totalIncome,
          totalExpenses,
          RATES_2025_26
        ));
      } else {
        setTaxEstimate(estimateTax(totalIncome, totalExpenses, RATES_2025_26));
      }
    } catch (error) {
      console.error('Failed to load quarter data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const quartersWithData = quarterData.filter(
    (q) => q.turnover > 0 || q.totalAllowableExpenses > 0
  ).length;

  if (isLoading) {
    return (
      <View className="flex-1 bg-light-primary dark:bg-dark-primary items-center justify-center">
        <ActivityIndicator size="large" color={colors.text} />
      </View>
    );
  }

  if (!taxEstimate) {
    return (
      <View className="flex-1 bg-light-primary dark:bg-dark-primary items-center justify-center p-4">
        <BaseCard>
          <Text className="text-light-text dark:text-dark-text text-center">
            No transactions yet. Add income and expenses to see your tax estimate.
          </Text>
        </BaseCard>
      </View>
    );
  }

  const netProfit = taxEstimate.netProfit;

  const basicBand = RATES_2025_26.basicRateThreshold - RATES_2025_26.personalAllowance;
  const higherBand = RATES_2025_26.higherRateThreshold - RATES_2025_26.basicRateThreshold;

  const personalAllowanceWidth = Math.min(netProfit, RATES_2025_26.personalAllowance);
  const basicRateWidth = Math.min(Math.max(netProfit - RATES_2025_26.personalAllowance, 0), basicBand);
  const higherRateWidth = Math.max(netProfit - RATES_2025_26.basicRateThreshold, 0);
  const totalBarWidth = Math.max(netProfit, RATES_2025_26.higherRateThreshold);

  const barHeight = 24;

  return (
    <ScrollView className="flex-1 bg-light-primary dark:bg-dark-primary p-4">
      {quartersWithData < 4 && (
        <View className="bg-yellow-100 dark:bg-yellow-900 p-3 rounded-lg mb-4">
          <Text className="text-yellow-800 dark:text-yellow-200 text-sm">
            Projected from {quartersWithData} of 4 quarters - figures extrapolated to a full year
          </Text>
        </View>
      )}

      <BaseCard className="mb-4">
        <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-3">
          Income & Profit
        </Text>
        <View className="gap-2">
          <View className="flex-row justify-between">
            <Text className="text-light-text dark:text-dark-text">Gross Income</Text>
            <Text className="font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.grossIncome)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-light-text dark:text-dark-text opacity-70">
              Allowable Expenses
            </Text>
            <Text className="font-mono text-light-text dark:text-dark-text opacity-70">
              ({formatGBP(taxEstimate.totalAllowableExpenses)})
            </Text>
          </View>
          <View className="flex-row justify-between pt-2 border-t border-light-border dark:border-dark-border">
            <Text className="font-semibold text-light-text dark:text-dark-text">Net Profit</Text>
            <Text className="font-semibold font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.netProfit)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-light-text dark:text-dark-text opacity-70">
              Personal Allowance
            </Text>
            <Text className="font-mono text-light-text dark:text-dark-text opacity-70">
              ({formatGBP(RATES_2025_26.personalAllowance)})
            </Text>
          </View>
          <View className="flex-row justify-between pt-2 border-t border-light-border dark:border-dark-border">
            <Text className="font-semibold text-light-text dark:text-dark-text">
              Taxable Profit
            </Text>
            <Text className="font-semibold font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.taxableProfit)}
            </Text>
          </View>
        </View>
      </BaseCard>

      {netProfit > 0 && (
        <BaseCard className="mb-4">
          <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-3">
            Tax Bands
          </Text>
          <View className="flex-row mb-2" style={{ height: barHeight }}>
            <View
              className="bg-green-500 rounded-l-full"
              style={{
                width: `${(personalAllowanceWidth / totalBarWidth) * 100}%`,
              }}
            />
            <View
              className="bg-blue-500"
              style={{
                width: `${(basicRateWidth / totalBarWidth) * 100}%`,
              }}
            />
            {higherRateWidth > 0 && (
              <View
                className="bg-red-500 rounded-r-full"
                style={{
                  width: `${(higherRateWidth / totalBarWidth) * 100}%`,
                }}
              />
            )}
          </View>
          <View className="flex-row justify-between">
            <View className="flex-row items-center gap-1">
              <View className="w-3 h-3 bg-green-500 rounded" />
              <Text className="text-xs text-light-text dark:text-dark-text">Allowance</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <View className="w-3 h-3 bg-blue-500 rounded" />
              <Text className="text-xs text-light-text dark:text-dark-text">Basic (20%)</Text>
            </View>
            {higherRateWidth > 0 && (
              <View className="flex-row items-center gap-1">
                <View className="w-3 h-3 bg-red-500 rounded" />
                <Text className="text-xs text-light-text dark:text-dark-text">Higher (40%)</Text>
              </View>
            )}
          </View>
        </BaseCard>
      )}

      <BaseCard className="mb-4">
        <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-3">
          Income Tax
        </Text>
        <View className="gap-2">
          {taxEstimate.basicRateTax > 0 && (
            <View className="flex-row justify-between">
              <Text className="text-light-text dark:text-dark-text">Basic Rate (20%)</Text>
              <Text className="font-mono text-light-text dark:text-dark-text">
                {formatGBP(taxEstimate.basicRateTax)}
              </Text>
            </View>
          )}
          {taxEstimate.higherRateTax > 0 && (
            <View className="flex-row justify-between">
              <Text className="text-light-text dark:text-dark-text">Higher Rate (40%)</Text>
              <Text className="font-mono text-light-text dark:text-dark-text">
                {formatGBP(taxEstimate.higherRateTax)}
              </Text>
            </View>
          )}
          {taxEstimate.additionalRateTax > 0 && (
            <View className="flex-row justify-between">
              <Text className="text-light-text dark:text-dark-text">Additional Rate (45%)</Text>
              <Text className="font-mono text-light-text dark:text-dark-text">
                {formatGBP(taxEstimate.additionalRateTax)}
              </Text>
            </View>
          )}
          <View className="flex-row justify-between pt-2 border-t border-light-border dark:border-dark-border">
            <Text className="font-semibold text-light-text dark:text-dark-text">
              Total Income Tax
            </Text>
            <Text className="font-semibold font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.totalIncomeTax)}
            </Text>
          </View>
        </View>
      </BaseCard>

      <BaseCard className="mb-4">
        <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-3">
          National Insurance
        </Text>
        <View className="gap-2">
          <View className="flex-row justify-between">
            <Text className="text-light-text dark:text-dark-text">Class 2 NI</Text>
            <Text className="font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.class2NI)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-light-text dark:text-dark-text">Class 4 NI</Text>
            <Text className="font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.class4NI)}
            </Text>
          </View>
          <View className="flex-row justify-between pt-2 border-t border-light-border dark:border-dark-border">
            <Text className="font-semibold text-light-text dark:text-dark-text">
              Total NI
            </Text>
            <Text className="font-semibold font-mono text-light-text dark:text-dark-text">
              {formatGBP(taxEstimate.totalNI)}
            </Text>
          </View>
        </View>
      </BaseCard>

      <View className="bg-indigo-600 dark:bg-indigo-800 p-5 rounded-lg mb-4">
        <Text className="text-white text-sm uppercase mb-2">Estimated Total Tax</Text>
        <Text className="text-white text-3xl font-bold mb-2">
          {formatGBP(taxEstimate.totalTaxAndNI)}
        </Text>
        <View className="flex-row justify-between">
          <Text className="text-indigo-200">
            Effective rate: {formatPercent(taxEstimate.effectiveRate)}
          </Text>
          <Text className="text-indigo-200">
            Set aside per quarter: {formatGBP(taxEstimate.estimatedQuarterlyTax)}
          </Text>
        </View>
      </View>

      <BaseCard className="mb-4">
        <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-3">
          Key Dates
        </Text>
        {taxYear.quarters.map((q) => (
          <View key={q.quarter} className="flex-row justify-between py-2 border-b border-light-border dark:border-dark-border">
            <Text className="text-light-text dark:text-dark-text">Q{q.quarter}</Text>
            <Text className="text-light-text dark:text-dark-text">
              {formatDeadline(q.submissionDeadline)}
            </Text>
          </View>
        ))}
        <View className="flex-row justify-between py-2">
          <Text className="text-light-text dark:text-dark-text font-semibold">
            Final Declaration
          </Text>
          <Text className="text-light-text dark:text-dark-text font-semibold">
            {formatDeadline(taxYear.finalDeclarationDeadline)}
          </Text>
        </View>
      </BaseCard>

      <BaseCard className="mb-6 bg-yellow-50 dark:bg-yellow-900/30">
        <Text className="text-yellow-800 dark:text-yellow-200 font-semibold mb-2">
          Important Disclaimer
        </Text>
        <Text className="text-yellow-700 dark:text-yellow-300 text-sm mb-2">
          These are estimates only based on 2025-26 rates and do not account for:
        </Text>
        <Text className="text-yellow-700 dark:text-yellow-300 text-sm mb-3">
          - Other income sources{'\n'}- Pension contributions{'\n'}- Gift Aid{'\n'}- Capital gains
        </Text>
        <Text
          className="text-blue-600 dark:text-blue-400 underline"
          onPress={() => Linking.openURL('https://www.gov.uk/self-assessment-tax-returns')}>
          Learn more at GOV.UK
        </Text>
      </BaseCard>
    </ScrollView>
  );
};

export default MtdAnnualEstimate;
