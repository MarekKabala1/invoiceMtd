import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useMtdData } from '@/hooks/useMtdData';
import { useTheme } from '@/context/ThemeContext';
import { EXPENSE_CATEGORY_LABELS, ALLOWABLE_CATEGORIES } from '@/utils/mtdCategories';
import { currentTaxYear, quarterForDate } from '@/utils/mtdDates';
import { estimateTax, RATES_2025_26, formatGBP } from '@/utils/mtdTaxCalc';
import { ExpenseCategory } from '@/types/mtd';
import BaseCard from '@/components/BaseCard';

const MtdQuarterlySummary: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const taxYear = currentTaxYear();
  const currentQuarter = quarterForDate(new Date());
  const [selectedQuarter, setSelectedQuarter] = useState(currentQuarter.quarter);

  const { aggregates, annualSummary, isLoading } = useMtdData({
    taxYear: taxYear.label,
    quarter: selectedQuarter,
  });

  const quarterInfo = taxYear.quarters.find((q) => q.quarter === selectedQuarter);
  const quarterlyEstimate = aggregates
    ? estimateTax(aggregates.turnover, aggregates.totalAllowableExpenses, RATES_2025_26)
    : null;

  const CategoryRow = ({
    category,
    value,
  }: {
    category: ExpenseCategory;
    value: number;
  }) => {
    const isZero = value === 0;
    return (
      <View className={`flex-row justify-between items-center py-2 border-b border-light-border dark:border-dark-border ${isZero ? 'opacity-50' : ''}`}>
        <Text className="text-light-text dark:text-dark-text flex-1">
          {EXPENSE_CATEGORY_LABELS[category]}
        </Text>
        <Text className="text-light-text dark:text-dark-text font-mono">
          {formatGBP(value)}
        </Text>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-light-primary dark:bg-dark-primary items-center justify-center">
        <ActivityIndicator size="large" color={colors.text} />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-light-primary dark:bg-dark-primary p-4">
      <Text className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
        Tax Year {taxYear.label}
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
        {taxYear.quarters.map((q) => (
          <TouchableOpacity
            key={q.quarter}
            onPress={() => setSelectedQuarter(q.quarter)}
            className={`px-4 py-2 mr-2 rounded-lg ${
              selectedQuarter === q.quarter
                ? 'bg-indigo-600'
                : 'bg-light-nav dark:bg-dark-nav'
            }`}>
            <Text
              className={`font-semibold ${
                selectedQuarter === q.quarter
                  ? 'text-white'
                  : 'text-light-text dark:text-dark-text'
              }`}>
              Q{q.quarter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {quarterInfo && (
        <BaseCard className="mb-4">
          <Text className="text-light-text dark:text-dark-text font-semibold mb-1">
            {quarterInfo.label}
          </Text>
          <Text className="text-light-text dark:text-dark-text opacity-70">
            Submission deadline: {quarterInfo.submissionDeadline}
          </Text>
        </BaseCard>
      )}

      <Text className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase mb-2">
        Income
      </Text>
      <BaseCard className="mb-4">
        <View className="flex-row justify-between items-center">
          <Text className="text-light-text dark:text-dark-text">Turnover / Sales</Text>
          <Text className="text-light-text dark:text-dark-text font-semibold font-mono">
            {formatGBP(aggregates?.turnover || 0)}
          </Text>
        </View>
      </BaseCard>

      <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-2">
        Allowable Expenses
      </Text>
      <BaseCard className="mb-4">
        {ALLOWABLE_CATEGORIES.filter((cat) => cat !== 'turnover').map((cat) => (
          <CategoryRow
            key={cat}
            category={cat}
            value={(aggregates as any)?.[cat] || 0}
          />
        ))}
        <View className="flex-row justify-between items-center py-2 mt-2 border-t-2 border-light-text dark:border-dark-text">
          <Text className="text-light-text dark:text-dark-text font-semibold">
            Total Allowable Expenses
          </Text>
          <Text className="text-light-text dark:text-dark-text font-semibold font-mono">
            {formatGBP(aggregates?.totalAllowableExpenses || 0)}
          </Text>
        </View>
      </BaseCard>

      <Text className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase mb-2">
        Disallowable Expenses
      </Text>
      <BaseCard className="mb-4">
        <CategoryRow
          category="businessEntertainmentCosts"
          value={aggregates?.businessEntertainmentCosts || 0}
        />
        <CategoryRow
          category="otherDisallowableExpenses"
          value={aggregates?.otherDisallowableExpenses || 0}
        />
        <Text className="text-xs text-orange-600 dark:text-orange-400 mt-2">
          These are tracked but cannot be deducted from your tax bill.
        </Text>
      </BaseCard>

      <BaseCard className="mb-4">
        <View className="flex-row justify-between items-center">
          <Text className="text-lg font-semibold text-light-text dark:text-dark-text">
            Net Profit
          </Text>
          <Text
            className={`text-lg font-bold font-mono ${
              (aggregates?.netProfit || 0) >= 0
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }`}>
            {formatGBP(aggregates?.netProfit || 0)}
          </Text>
        </View>
      </BaseCard>

      {quarterlyEstimate && (
        <BaseCard className="mb-4">
          <Text className="text-sm font-semibold text-light-text dark:text-dark-text uppercase mb-3">
            Quarterly Tax Estimate
          </Text>
          <View className="gap-2">
            <View className="flex-row justify-between">
              <Text className="text-light-text dark:text-dark-text">Income Tax</Text>
              <Text className="font-mono text-light-text dark:text-dark-text">
                {formatGBP(quarterlyEstimate.totalIncomeTax)}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-light-text dark:text-dark-text">Class 4 NI</Text>
              <Text className="font-mono text-light-text dark:text-dark-text">
                {formatGBP(quarterlyEstimate.class4NI)}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-light-text dark:text-dark-text">Class 2 NI</Text>
              <Text className="font-mono text-light-text dark:text-dark-text">
                {formatGBP(quarterlyEstimate.class2NI)}
              </Text>
            </View>
            <View className="flex-row justify-between pt-2 border-t border-light-border dark:border-dark-border">
              <Text className="font-semibold text-light-text dark:text-dark-text">Total</Text>
              <Text className="font-semibold font-mono text-light-text dark:text-dark-text">
                {formatGBP(quarterlyEstimate.totalTaxAndNI)}
              </Text>
            </View>
          </View>
          <Text className="text-xs text-light-text dark:text-dark-text opacity-50 mt-3">
            Estimate based on this quarter's figures only using 2025-26 rates.
          </Text>
        </BaseCard>
      )}

      <TouchableOpacity
        onPress={() => router.push('/(stack)/addMtdTransaction')}
        className="bg-indigo-600 p-4 rounded-lg mb-6">
        <Text className="text-white text-center font-semibold">
          Add MTD Record
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default MtdQuarterlySummary;
