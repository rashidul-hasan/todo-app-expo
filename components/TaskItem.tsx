import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task } from '@/types/tasks';
import { COLORS, SPACING } from '../utils/constants';

interface TaskItemProps {
  task: Task;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export const TaskItem = React.memo<TaskItemProps>(
  ({ task, onDelete, onToggleFavorite }) => {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onToggleFavorite(task.id)}
          accessibilityLabel={
            task.isFavorite ? 'Unmark as favorite' : 'Mark as favorite'
          }
          accessibilityRole="button"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.favoriteIcon}>
            {task.isFavorite ? '★' : '☆'}
          </Text>
        </TouchableOpacity>

        <Text
          style={[styles.text, task.isFavorite && styles.favoriteText]}
          numberOfLines={3}
        >
          {task.text}
        </Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(task.id)}
          accessibilityLabel="Delete task"
          accessibilityRole="button"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.deleteIcon}>×</Text>
        </TouchableOpacity>
      </View>
    );
  }
);

TaskItem.displayName = 'TaskItem';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  favoriteButton: {
    padding: SPACING.xs,
    marginRight: SPACING.md,
  },
  favoriteIcon: {
    fontSize: 24,
    color: COLORS.warning,
  },
  text: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
  },
  favoriteText: {
    fontWeight: '600',
  },
  deleteButton: {
    padding: SPACING.xs,
    marginLeft: SPACING.md,
  },
  deleteIcon: {
    fontSize: 32,
    color: COLORS.danger,
    fontWeight: '300',
  },
});
