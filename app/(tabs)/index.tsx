import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '@/hooks/useTasks';
import { TaskItem } from '@/components/TaskItem';
import { EmptyState } from '@/components/EmptyState';
import { Task } from '@/types/tasks';
import { COLORS, SPACING } from '@/utils/constants';

export default function HomeScreen() {
  const [inputText, setInputText] = useState('');
  const {
    tasks,
    loading,
    addTask,
    deleteTask,
    toggleFavorite,
    totalCount,
    favoriteCount,
  } = useTasks();

  const handleAddTask = async () => {
    const success = await addTask(inputText);
    if (success) {
      setInputText('');
    }
  };

  const renderTaskItem = ({ item }: { item: Task }) => (
    <TaskItem
      task={item}
      onDelete={deleteTask}
      onToggleFavorite={toggleFavorite}
    />
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View
        style={styles.keyboardView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My To-Do List</Text>
          <View style={styles.statsContainer}>
            <Text style={styles.subtitle}>
              {totalCount} {totalCount === 1 ? 'task' : 'tasks'}
            </Text>
            {favoriteCount > 0 && (
              <Text style={styles.favoriteCount}>
                {' '}
                • {favoriteCount} ★
              </Text>
            )}
          </View>
        </View>

        {/* Input Section */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Add a new task..."
            placeholderTextColor={COLORS.textSecondary}
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity
            style={[
              styles.addButton,
              !inputText.trim() && styles.addButtonDisabled,
            ]}
            onPress={handleAddTask}
            disabled={!inputText.trim()}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderTaskItem}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  favoriteCount: {
    fontSize: 14,
    color: COLORS.warning,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: COLORS.inputBackground,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    fontSize: 16,
    color: COLORS.text,
  },
  addButton: {
    width: 50,
    height: 50,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.md,
  },
  addButtonDisabled: {
    backgroundColor: COLORS.disabled,
  },
  addButtonText: {
    fontSize: 32,
    color: COLORS.white,
    fontWeight: '300',
  },
  listContent: {
    padding: SPACING.lg,
  },
});