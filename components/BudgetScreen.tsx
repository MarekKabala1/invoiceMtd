import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { format } from 'date-fns';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ThemeToggle from './ThemeToggle';
import BaseCard from './BaseCard';
import { useTheme } from '@/context/ThemeContext';
import TransactionList from '@/components/TransactionList';
import { useBudgetData } from '@/hooks/useBudgetData';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';

const BudgetScreen: React.FC = () => {
	const insets = useSafeAreaInsets();
	const { colors } = useTheme();
	const router = useRouter();
	const budget = useBudgetData();

	return (
		<View
			className='flex-1 bg-light-primary dark:bg-dark-primary'
			style={{ paddingTop: insets.top }}>
			<View className='flex-1 gap-2 p-2 mb-20'>
				<View className='w-full items-end'>
					<ThemeToggle size={30} />
				</View>
				<BaseCard>
					<View className='flex-row justify-between items-center'>
						<TouchableOpacity
							onPress={budget.handlePreviousMonth}
							className='p-2'>
							<Ionicons name='chevron-back' size={24} color={colors.text} />
						</TouchableOpacity>
						<Text className='text-lg font-semibold text-light-text dark:text-dark-text'>
							{format(budget.currentDate, 'MMMM yyyy')}
						</Text>
						<TouchableOpacity onPress={budget.handleNextMonth} className='p-2'>
							<Ionicons name='chevron-forward' size={24} color={colors.text} />
						</TouchableOpacity>
					</View>
					<View className='flex-row justify-between items-center mb-2'>
						<Text className='text-success font-semibold'>
							Income: £{budget.totalIncomeForTheMonth.toFixed(2)}
						</Text>
						<Text className='text-danger font-semibold'>
							Expenses: £{budget.totalExpensesForTheMonth.toFixed(2)}
						</Text>
					</View>
					<View className='flex-col justify-between items-start mb-2'>
						<Text className='text-light-text dark:text-dark-text font-bold text-xl'>
							Total: £{budget.monthlyBalance.toFixed(2)}
						</Text>
						<Text className='text-light-text dark:text-dark-text font-bold text-xs pl-1'>
							Balance: £{budget.previousBalance.toFixed(2)}
						</Text>
					</View>
				</BaseCard>

				<TouchableOpacity onPress={() => router.push('/(stack)/addMtdTransaction')}>
					<BaseCard className='bg-indigo-50 dark:bg-indigo-900/30'>
						<View className='flex-row items-center justify-between'>
							<View className='flex-row items-center gap-3'>
								<View className='bg-indigo-600 p-2 rounded-lg'>
									<FontAwesome5 name='file-invoice-dollar' size={20} color='white' />
								</View>
								<View>
									<Text className='text-light-text dark:text-dark-text font-semibold'>
										MTD Tax Records
									</Text>
									<Text className='text-light-text dark:text-dark-text text-xs opacity-70'>
										Track income & expenses for HMRC
									</Text>
								</View>
							</View>
							<Ionicons name='chevron-forward' size={20} color={colors.text} />
						</View>
					</BaseCard>
				</TouchableOpacity>

				<TransactionList budget={budget} />
			</View>
		</View>
	);
};

export default BudgetScreen;
