import { useState, useCallback, useEffect } from 'react';
import { useFocusEffect } from 'expo-router';
import { aggregateQuarter, getAnnualSummary } from '@/db/mtdOperations';
import { QuarterAggregates, MtdAnnualSummaryRow } from '@/types/mtd';

interface UseMtdDataParams {
  taxYear: string;
  quarter: 1 | 2 | 3 | 4;
}

export const useMtdData = ({ taxYear, quarter }: UseMtdDataParams) => {
  const [aggregates, setAggregates] = useState<QuarterAggregates | null>(null);
  const [annualSummary, setAnnualSummary] = useState<MtdAnnualSummaryRow | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [quarterData, annualData] = await Promise.all([
        aggregateQuarter(taxYear, quarter),
        getAnnualSummary(taxYear),
      ]);
      setAggregates(quarterData);
      setAnnualSummary(annualData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch MTD data';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [taxYear, quarter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  return {
    aggregates,
    annualSummary,
    isLoading,
    error,
    refresh: fetchData,
  };
};
