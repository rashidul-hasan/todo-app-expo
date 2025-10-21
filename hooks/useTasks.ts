import { useCallback, useMemo } from 'react';
import { Alert, ToastAndroid } from 'react-native';
import { Task } from '@/types/tasks';
import { useTaskStorage } from './useTaskStorage';

export function useTasks() {
  const { data: tasks, loading, error, updateData } = useTaskStorage();

  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      return b.createdAt - a.createdAt; //latest first
    });
  }, [tasks]);

  const addTask = useCallback(
    async (text: string) => {
      const trimmedText = text.trim();

      if (!trimmedText) {
        Alert.alert('Invalid Input', 'Please enter a task');
        return false;
      }

      const newTask: Task = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        text: trimmedText,
        isFavorite: false,
        createdAt: Date.now(),
      };

      try {
        await updateData((prevTasks) => [newTask, ...prevTasks]);
        ToastAndroid.show('Task created!', 200);
        return true;
      } catch (err) {
        Alert.alert('Error', 'Failed to add task. Please try again.');
        return false;
      }
    },
    [updateData]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      try {
        await updateData((prevTasks) =>
          prevTasks.filter((task) => task.id !== id)
        );
        ToastAndroid.show('Task deleted!', 200);
      } catch (err) {
        Alert.alert('Error', 'Failed to delete task. Please try again.');
      }
    },
    [updateData]
  );

  const toggleFavorite = useCallback(
    async (id: string) => {
      try {
        await updateData((prevTasks) =>
          prevTasks.map((task) =>
            task.id === id ? { ...task, isFavorite: !task.isFavorite } : task
          )
        );
        ToastAndroid.show('Favorite state updates!', 200);
      } catch (err) {
        Alert.alert('Error', 'Failed to update task. Please try again.');
      }
    },
    [updateData]
  );

  const confirmDelete = useCallback(
    (id: string) => {
      Alert.alert(
        'Delete Task',
        'Are you sure you want to delete this task?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => deleteTask(id),
          },
        ]
      );
    },
    [deleteTask]
  );

  return {
    tasks: sortedTasks,
    loading,
    error,
    addTask,
    deleteTask: confirmDelete,
    toggleFavorite,
    totalCount: tasks.length,
    favoriteCount: tasks.filter((t) => t.isFavorite).length,
  };
}