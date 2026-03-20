import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useMtdDeadlines } from '@/hooks/useMtdDeadlines';
import { useTheme } from '@/context/ThemeContext';
import {
  STATUS_DEADLINE_COLOR,
  STATUS_DEADLINE_DOT,
  STATUS_DEADLINE_BADGE_BG,
  STATUS_DEADLINE_BORDER,
  STATUS_DEADLINE_LABEL,
} from '@/utils/mtdCategories';
import BaseCard from '@/components/BaseCard';

const MtdDeadlines: React.FC = () => {
  const { colors } = useTheme();
  const { overdue, urgent, upcoming, nextDeadline } = useMtdDeadlines(2);

  const openGovUK = () => {
    Linking.openURL('https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax');
  };

  const DeadlineCard = ({ item }: { item: typeof nextDeadline }) => {
    if (!item) return null;

    return (
      <BaseCard className={`mb-3 border-l-4 ${STATUS_DEADLINE_BORDER[item.status]}`}>
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center gap-2">
            <View className={`w-3 h-3 rounded-full ${STATUS_DEADLINE_DOT[item.status]}`} />
            <Text className="text-xs font-semibold text-light-text dark:text-dark-text uppercase">
              {item.type === 'quarterly' ? `Q${item.quarter} UPDATE` : 'FINAL DECLARATION'}
            </Text>
          </View>
          <View className={`${STATUS_DEADLINE_BADGE_BG[item.status]} px-2 py-1 rounded-full`}>
            <Text className={`text-xs font-semibold ${STATUS_DEADLINE_COLOR[item.status]}`}>
              {STATUS_DEADLINE_LABEL[item.status]}
            </Text>
          </View>
        </View>

        <Text className="text-lg font-semibold text-light-text dark:text-dark-text mb-1">
          {item.label}
        </Text>

        <View className="flex-row justify-between items-center">
          <Text className="text-light-text dark:text-dark-text opacity-70">
            {item.taxYear}
          </Text>
          <Text className="text-light-text dark:text-dark-text">
            {item.deadlineFormatted}
          </Text>
        </View>

        <View className="mt-2">
          <Text className={`font-semibold ${STATUS_DEADLINE_COLOR[item.status]}`}>
            {item.daysUntil < 0
              ? `${Math.abs(item.daysUntil)} days overdue`
              : item.daysUntil === 0
              ? 'Due today'
              : `${item.daysUntil} days remaining`}
          </Text>
        </View>
      </BaseCard>
    );
  };

  const Section = ({
    title,
    items,
  }: {
    title: string;
    items: typeof overdue;
  }) => {
    if (items.length === 0) return null;

    return (
      <View className="mb-6">
        <Text className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
          {title} ({items.length})
        </Text>
        {items.map((item, index) => (
          <DeadlineCard key={`${item.taxYear}-${item.quarter || 'final'}-${index}`} item={item} />
        ))}
      </View>
    );
  };

  return (
    <ScrollView className="flex-1 bg-light-primary dark:bg-dark-primary p-4">
      {nextDeadline && (
        <View className="mb-6">
          <Text className="text-sm font-semibold text-light-text dark:text-dark-text opacity-70 uppercase mb-2">
            Next Deadline
          </Text>
          <DeadlineCard item={nextDeadline} />
        </View>
      )}

      <Section title="Overdue" items={overdue} />
      <Section title="Due within 14 days" items={urgent} />
      <Section title="Upcoming" items={upcoming} />

      <BaseCard className="mb-6">
        <Text className="text-light-text dark:text-dark-text font-semibold mb-2">
          About MTD Quarterly Obligations
        </Text>
        <Text className="text-light-text dark:text-dark-text opacity-70 mb-3">
          Under Making Tax Digital for Income Tax, you must submit quarterly updates of your
          income and expenses to HMRC. Each update is due approximately one month after
          the end of each quarter.
        </Text>
        <TouchableOpacity onPress={openGovUK}>
          <Text className="text-blue-600 dark:text-blue-400 underline">
            Learn more at GOV.UK
          </Text>
        </TouchableOpacity>
      </BaseCard>
    </ScrollView>
  );
};

export default MtdDeadlines;
