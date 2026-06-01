import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import * as tasksApi from '../api/tasks';
import { getErrorMessage, useAuth } from '../context/AuthContext';
import { MainStackParamList } from '../navigation/types';
import { Task } from '../types/task';
import { confirmAction } from '../utils/confirm';
import { formatDate } from '../utils/formatDate';

type Props = NativeStackScreenProps<MainStackParamList, 'TaskDetails'>;

export function TaskDetailsScreen({ navigation, route }: Props) {
  const { taskId } = route.params;
  const { token } = useAuth();
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadTask = useCallback(async () => {
    if (!token) {
      return;
    }

    setError(null);

    try {
      const data = await tasksApi.getTask(token, taskId);
      setTask(data);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, [token, taskId]);

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      loadTask().finally(() => setIsLoading(false));
    }, [loadTask]),
  );

  const handleDelete = async () => {
    const confirmed = await confirmAction(
      'Delete task',
      'Are you sure you want to delete this task?',
    );

    if (!confirmed || !token) {
      return;
    }

    setDeleteError(null);
    setIsDeleting(true);

    try {
      await tasksApi.deleteTask(token, taskId);
      navigation.popToTop();
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (error || !task) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error ?? 'Task not found'}</Text>
        <TouchableOpacity style={styles.button} onPress={loadTask}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{task.status}</Text>
      </View>

      <Text style={styles.label}>Description</Text>
      <Text style={styles.body}>{task.description}</Text>

      <Text style={styles.label}>Due date</Text>
      <Text style={styles.body}>{formatDate(task.dueDate)}</Text>

      <Text style={styles.label}>Created</Text>
      <Text style={styles.body}>{formatDate(task.createdAt)}</Text>

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditTask', { taskId: task.id })}
      >
        <Text style={styles.editButtonText}>Edit</Text>
      </TouchableOpacity>

      {deleteError ? (
        <Text style={styles.deleteError}>{deleteError}</Text>
      ) : null}

      <TouchableOpacity
        style={[styles.deleteButton, isDeleting && styles.buttonDisabled]}
        onPress={handleDelete}
        disabled={isDeleting}
      >
        {isDeleting ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.deleteButtonText}>Delete</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#eff6ff',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 20,
  },
  badgeText: {
    color: '#2563eb',
    fontWeight: '600',
  },
  label: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
    color: '#222',
    marginBottom: 16,
    lineHeight: 22,
  },
  editButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#dc2626',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteError: {
    color: '#c00',
    textAlign: 'center',
    marginTop: 12,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  error: {
    color: '#c00',
    textAlign: 'center',
    marginBottom: 8,
  },
});
