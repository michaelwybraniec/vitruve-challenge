import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { CalculationHistory } from '../types/calculator';

const HISTORY_KEY = 'calculator-history';

export const useHistory = () => {
  const queryClient = useQueryClient();

  const { data: history = [] } = useQuery<CalculationHistory[]>({
    queryKey: [HISTORY_KEY],
    initialData: [],
  });

  const addHistory = useMutation({
    mutationFn: async (entry: Omit<CalculationHistory, 'id' | 'timestamp'>) => {
      const newEntry: CalculationHistory = {
        ...entry,
        id: Date.now().toString(),
        timestamp: new Date(),
      };
      const current = queryClient.getQueryData<CalculationHistory[]>([HISTORY_KEY]) || [];
      return [...current, newEntry].slice(-50); // Keep last 50 entries
    },
    onSuccess: (data) => {
      queryClient.setQueryData([HISTORY_KEY], data);
    },
  });

  const clearHistory = useMutation({
    mutationFn: async () => {
      return [];
    },
    onSuccess: () => {
      queryClient.setQueryData([HISTORY_KEY], []);
    },
  });

  return {
    history,
    addHistory: (expression: string, result: number) => {
      addHistory.mutate({ expression, result });
    },
    clearHistory: () => clearHistory.mutate(),
  };
};

