import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme } from '@/context/ThemeContext';
import { useMtdTransaction } from '@/hooks/useMtdTransaction';
import { EXPENSE_CATEGORY_LABELS, EXPENSE_ONLY_CATEGORIES, INCOME_CATEGORIES } from '@/utils/mtdCategories';
import { quarterForDate, fromISO, toISO } from '@/utils/mtdDates';
import { ExpenseCategory } from '@/types/mtd';

const mtdTransactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  date: z.string().min(1, 'Date is required'),
  amount: z.coerce.number().positive('Amount must be positive'),
  description: z.string().min(1, 'Description is required'),
  category: z.string().min(1, 'Category is required'),
  notes: z.string().optional(),
  receiptRef: z.string().optional(),
});

type MtdTransactionForm = z.infer<typeof mtdTransactionSchema>;

const AddMtdTransaction: React.FC = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const { addTransaction, isLoading } = useMtdTransaction();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<MtdTransactionForm>({
    defaultValues: {
      type: 'expense',
      date: toISO(new Date()),
      amount: 0,
      description: '',
      category: 'costOfGoodsAllowable',
      notes: '',
      receiptRef: '',
    },
  });

  const type = watch('type');
  const date = watch('date');

  const selectedQuarter = date ? quarterForDate(fromISO(date)) : null;

  const handleTypeChange = (newType: 'income' | 'expense') => {
    setValue('type', newType);
    setValue('category', newType === 'income' ? 'turnover' : 'costOfGoodsAllowable');
  };

  const onSubmit = async (data: MtdTransactionForm) => {
    try {
      await addTransaction({
        date: data.date,
        description: data.description,
        amount: data.amount,
        type: data.type,
        category: data.category as ExpenseCategory,
        notes: data.notes || undefined,
        receiptRef: data.receiptRef || undefined,
      });

      const quarter = quarterForDate(fromISO(data.date));
      Alert.alert('Success', `Saved to ${quarter.label}`, [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to save transaction');
    }
  };

  return (
    <ScrollView className="flex-1 bg-light-primary dark:bg-dark-primary p-4">
      <View className="gap-4">
        <View className="flex-row gap-2">
          <TouchableOpacity
            onPress={() => handleTypeChange('income')}
            className={`flex-1 p-4 rounded-lg ${
              type === 'income' ? 'bg-green-600' : 'bg-light-nav dark:bg-dark-nav'
            }`}>
            <Text className={`text-center font-semibold ${
              type === 'income' ? 'text-white' : 'text-light-text dark:text-dark-text'
            }`}>
              Income
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleTypeChange('expense')}
            className={`flex-1 p-4 rounded-lg ${
              type === 'expense' ? 'bg-red-600' : 'bg-light-nav dark:bg-dark-nav'
            }`}>
            <Text className={`text-center font-semibold ${
              type === 'expense' ? 'text-white' : 'text-light-text dark:text-dark-text'
            }`}>
              Expense
            </Text>
          </TouchableOpacity>
        </View>

        <View className="gap-2">
          <Text className="text-light-text dark:text-dark-text">Date</Text>
          <Controller
            control={control}
            name="date"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className={`border rounded-lg p-3 ${
                  errors.date
                    ? 'border-danger text-danger'
                    : 'border-light-text dark:border-dark-text text-light-text dark:text-dark-text'
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={colors.text}
              />
            )}
          />
          {errors.date && (
            <Text className="text-red-500 text-xs">{errors.date.message}</Text>
          )}
          {selectedQuarter && (
            <View className="bg-blue-100 dark:bg-blue-900 px-3 py-2 rounded-full self-start">
              <Text className="text-blue-700 dark:text-blue-200 text-sm">
                {selectedQuarter.label}
              </Text>
            </View>
          )}
        </View>

        <View className="gap-2">
          <Text className="text-light-text dark:text-dark-text">Amount (£)</Text>
          <Controller
            control={control}
            name="amount"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className={`border rounded-lg p-3 ${
                  errors.amount
                    ? 'border-danger text-danger'
                    : 'border-light-text dark:border-dark-text text-light-text dark:text-dark-text'
                }`}
                keyboardType="decimal-pad"
                value={value === 0 ? '' : value?.toString()}
                onChangeText={(text) => {
                  const numericValue = text.replace(/[^0-9.]/g, '');
                  onChange(numericValue);
                }}
                placeholder="0.00"
                placeholderTextColor={colors.text}
              />
            )}
          />
          {errors.amount && (
            <Text className="text-red-500 text-xs">{errors.amount.message}</Text>
          )}
        </View>

        <View className="gap-2">
          <Text className="text-light-text dark:text-dark-text">Description</Text>
          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className={`border rounded-lg p-3 ${
                  errors.description
                    ? 'border-danger text-danger'
                    : 'border-light-text dark:border-dark-text text-light-text dark:text-dark-text'
                }`}
                value={value}
                onChangeText={onChange}
                placeholder="Enter description"
                placeholderTextColor={colors.text}
              />
            )}
          />
          {errors.description && (
            <Text className="text-red-500 text-xs">{errors.description.message}</Text>
          )}
        </View>

        <View className="gap-2">
          <Text className="text-light-text dark:text-dark-text">HMRC Category</Text>
          <Controller
            control={control}
            name="category"
            render={({ field: { onChange, value } }) => (
              <ScrollView className="max-h-48 border rounded-lg border-light-text dark:border-dark-text">
                {type === 'income' ? (
                  INCOME_CATEGORIES.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => onChange(cat)}
                      className={`p-3 border-b border-light-border dark:border-dark-border ${
                        value === cat ? 'bg-green-100 dark:bg-green-900' : ''
                      }`}>
                      <Text className="text-light-text dark:text-dark-text">
                        {EXPENSE_CATEGORY_LABELS[cat]}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <>
                    <Text className="p-2 bg-light-nav dark:bg-dark-nav text-xs font-semibold text-light-text dark:text-dark-text">
                      ALLOWABLE EXPENSES
                    </Text>
                    {EXPENSE_ONLY_CATEGORIES.filter(
                      (cat) => cat !== 'businessEntertainmentCosts' && cat !== 'otherDisallowableExpenses'
                    ).map((cat) => (
                      <TouchableOpacity
                        key={cat}
                        onPress={() => onChange(cat)}
                        className={`p-3 border-b border-light-border dark:border-dark-border ${
                          value === cat ? 'bg-green-100 dark:bg-green-900' : ''
                        }`}>
                        <Text className="text-light-text dark:text-dark-text">
                          {EXPENSE_CATEGORY_LABELS[cat]}
                        </Text>
                      </TouchableOpacity>
                    ))}
                    <Text className="p-2 bg-light-nav dark:bg-dark-nav text-xs font-semibold text-light-text dark:text-dark-text">
                      DISALLOWABLE EXPENSES
                    </Text>
                    {['businessEntertainmentCosts', 'otherDisallowableExpenses' as ExpenseCategory].map((cat) => (
                      <TouchableOpacity
                        key={cat}
                        onPress={() => onChange(cat)}
                        className={`p-3 border-b border-light-border dark:border-dark-border ${
                          value === cat ? 'bg-orange-100 dark:bg-orange-900' : ''
                        }`}>
                        <Text className="text-light-text dark:text-dark-text">
                          {EXPENSE_CATEGORY_LABELS[cat]}
                        </Text>
                        <Text className="text-xs text-orange-600 dark:text-orange-400">
                          Cannot be deducted from tax
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </>
                )}
              </ScrollView>
            )}
          />
          {errors.category && (
            <Text className="text-red-500 text-xs">{errors.category.message}</Text>
          )}
        </View>

        <View className="gap-2">
          <Text className="text-light-text dark:text-dark-text">Receipt Reference (optional)</Text>
          <Controller
            control={control}
            name="receiptRef"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border rounded-lg p-3 border-light-text dark:border-dark-text text-light-text dark:text-dark-text"
                value={value || ''}
                onChangeText={onChange}
                placeholder="Receipt number or note"
                placeholderTextColor={colors.text}
              />
            )}
          />
        </View>

        <View className="gap-2">
          <Text className="text-light-text dark:text-dark-text">Notes (optional)</Text>
          <Controller
            control={control}
            name="notes"
            render={({ field: { onChange, value } }) => (
              <TextInput
                className="border rounded-lg p-3 border-light-text dark:border-dark-text text-light-text dark:text-dark-text"
                value={value || ''}
                onChangeText={onChange}
                placeholder="Additional notes"
                placeholderTextColor={colors.text}
                multiline
                numberOfLines={3}
              />
            )}
          />
        </View>

        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
          className="bg-light-nav dark:bg-dark-nav p-4 rounded-lg mt-4">
          <Text className="text-light-text dark:text-dark-text text-center font-semibold">
            {isLoading ? 'Saving...' : 'Save Transaction'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AddMtdTransaction;
