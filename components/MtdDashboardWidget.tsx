import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';
import { useMtdDeadlines } from '@/hooks/useMtdDeadlines';
import { aggregateQuarter } from '@/db/mtdOperations';
import { currentTaxYear, quarterForDate, taxYearLabel, currentTaxYearStart } from '@/utils/mtdDates';
import { estimateTax, RATES_2025_26, formatGBP } from '@/utils/mtdTaxCalc';
import { STATUS_DEADLINE_COLOR, STATUS_DEADLINE_DOT } from '@/utils/mtdCategories';
import BaseCard from '@/components/BaseCard';

const MtdDashboardWidget: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { nextDeadline } = useMtdDeadlines(1);

  const taxYear = currentTaxYear();
  const currentQuarter = quarterForDate(new Date());

  const [isLoading, setIsLoading] = useState(true);
  const [netProfit, setNetProfit] = useState<number | null>(null);
  const [quarterlyTax, setQuarterlyTax] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const aggregates = await aggregateQuarter(taxYear.label, currentQuarter.quarter);
      const estimate = estimateTax(aggregates.turnover, aggregates.totalAllowableExpenses, RATES_2025_26);
      setNetProfit(aggregates.netProfit);
      setQuarterlyTax(estimate.estimatedQuarterlyTax);
    } catch (error) {
      console.error('Failed to load MTD data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BaseCard className="mb-4">
      <View className="bg-indigo-600 dark:bg-indigo-800 -mx-4 -mt-4 px-4 py-3 mb-3 rounded-t-lg">
        <View className="flex-row justify-between items-center">
          <Text className="text-white font-semibold">MTD for Income Tax</Text>
          <View className="bg-indigo-500 px-2 py-1 rounded">
            <Text className="text-white text-xs">{taxYear.label}</Text>
          </View>
        </View>
        <Text className="text-indigo-200 text-sm mt-1">
          Q{currentQuarter.quarter} - {currentQuarter.periodStart.slice(0, 7)}
        </Text>
      </View>

      <View className="flex-row gap-3 mb-3">
        <View className="flex-1 bg-light-nav dark:bg-dark-nav p-3 rounded-lg">
          <Text className="text-xs text-light-text dark:text-dark-text opacity-70 mb-1">
            Net Profit Q{currentQuarter.quarter}
          </Text>
          {isLoading ? (
            <ActivityIndicator size="small" color={colors.text} />
          ) : (
            <Text className="text-lg font-bold text-light-text dark:text-dark-text">
              {netProfit !== null ? formatGBP(netProfit) : '...'}
            </Text>
          )}
        </View>
        <View className="flex-1 bg-light-nav dark:bg-dark-nav p-3 rounded-lg">
          <Text className="text-xs text-light-text dark:text-dark-text opacity-70 mb-1">
            Est. Quarterly Tax
          </Text>
          {isLoading ? (
            <ActivityIndicator size="small" color={colors.text} />
          ) : (
            <Text className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {quarterlyTax !== null ? formatGBP(quarterlyTax) : '...'}
            </Text>
          )}
        </View>
      </View>

      {nextDeadline && (
        <View className="flex-row items-center justify-between py-2 border-t border-light-border dark:border-dark-border mb-3">
          <View className="flex-row items-center gap-2">
            <View className={`w-2 h-2 rounded-full ${STATUS_DEADLINE_DOT[nextDeadline.status]}`} />
            <Text className="text-light-text dark:text-dark-text text-sm">
              {nextDeadline.label}
            </Text>
          </View>
          <Text className={`text-sm font-semibold ${STATUS_DEADLINE_COLOR[nextDeadline.status]}`}>
            {nextDeadline.daysUntil < 0
              ? `${Math.abs(nextDeadline.daysUntil)}d overdue`
              : `${nextDeadline.daysUntil}d`}
          </Text>
        </View>
      )}

      <View className="flex-row border-t border-light-border dark:border-dark-border pt-3">
        <TouchableOpacity
          onPress={() => router.push('/(stack)/mtdDeadlines')}
          className="flex-1 items-center">
          <Text className="text-light-text dark:text-dark-text text-xs">Deadlines</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/(stack)/mtdQuarterlySummary')}
          className="flex-1 items-center">
          <Text className="text-light-text dark:text-dark-text text-xs">Quarters</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/(stack)/addMtdTransaction')}
          className="flex-1 items-center">
          <Text className="text-light-text dark:text-dark-text text-xs">Add record</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/(stack)/mtdAnnualEstimate')}
          className="flex-1 items-center">
          <Text className="text-light-text dark:text-dark-text text-xs">Tax est.</Text>
        </TouchableOpacity>
      </View>
    </BaseCard>
  );
};

export default MtdDashboardWidget;
