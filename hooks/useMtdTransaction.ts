import { useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { addMtdTransaction, deleteMtdTransaction, refreshCurrentYear } from '@/db/mtdOperations';
import { NewMtdTransaction } from '@/types/mtd';

export const useMtdTransaction = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addTransaction = useCallback(async (tx: NewMtdTransaction) => {
    setIsLoading(true);
    setError(null);
    try {
      await addMtdTransaction(tx);
      await refreshCurrentYear();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to add transaction';
      setError(message);
      Alert.alert('Error', message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteTransaction = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteMtdTransaction(id);
      await refreshCurrentYear();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete transaction';
      setError(message);
      Alert.alert('Error', message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    addTransaction,
    deleteTransaction,
    isLoading,
    error,
  };
};
