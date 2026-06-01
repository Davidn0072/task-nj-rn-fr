import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import * as tasksApi from '../api/tasks';
import { TaskForm, TaskFormValues } from '../components/TaskForm';
import { getErrorMessage, useAuth } from '../context/AuthContext';
import { MainStackParamList } from '../navigation/types';
import { Task } from '../types/task';
import { toDateInputValue } from '../utils/formatDate';

type Props = NativeStackScreenProps<MainStackParamList, 'EditTask'>;

export function EditTaskScreen({ navigation, route }: Props) {
  const { taskId } = route.params;
  const { token } = useAuth();
  const [task, setTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!token) {
        return;
      }

      try {
        const data = await tasksApi.getTask(token, taskId);
        setTask(data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [token, taskId]);

  const handleSubmit = async (values: TaskFormValues) => {
    if (!token) {
      return;
    }

    if (!values.title || !values.description) {
      setError('Title and description are required');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      await tasksApi.updateTask(token, taskId, {
        title: values.title,
        description: values.description,
        status: values.status,
        dueDate: values.dueDate ? values.dueDate : null,
      });
      navigation.goBack();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (!task) {
    return null;
  }

  return (
    <TaskForm
      initialValues={{
        title: task.title,
        description: task.description,
        status: task.status,
        dueDate: toDateInputValue(task.dueDate),
      }}
      submitLabel="Save changes"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      error={error}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});
