import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '@/types/tasks';
import { STORAGE_KEY } from '@/utils/constants';

interface UseTaskStorageReturn {
  data: Task[];
  loading: boolean;
  error: Error | null;
  updateData: (value: Task[] | ((prev: Task[]) => Task[])) => Promise<void>;
  clearData: () => Promise<void>;
}

export function useTaskStorage(): UseTaskStorageReturn {
  const [data, setData] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const item = await AsyncStorage.getItem(STORAGE_KEY);
      
      if (item !== null) {
        const parsedData = JSON.parse(item);
        setData(parsedData);
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to load data');
      setError(error);
      console.error('Error loading data from AsyncStorage:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateData = useCallback(
    async (value: Task[] | ((prev: Task[]) => Task[])) => {
      try {
        const newValue = value instanceof Function ? value(data) : value;
        setData(newValue);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newValue));
      } catch (err) {
        const error = err instanceof Error ? err : new Error('Failed to save data');
        setError(error);
        console.error('Error saving data to AsyncStorage:', error);
        throw error;
      }
    },
    [data]
  );

  const clearData = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setData([]);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to clear data');
      setError(error);
      console.error('Error clearing data from AsyncStorage:', error);
      throw error;
    }
  }, []);

  return { data, loading, error, updateData, clearData };
}