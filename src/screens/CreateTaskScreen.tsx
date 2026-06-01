import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import * as tasksApi from '../api/tasks';
import { TaskForm, TaskFormValues } from '../components/TaskForm';
import { getErrorMessage, useAuth } from '../context/AuthContext';
import { MainStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<MainStackParamList, 'CreateTask'>;

export function CreateTaskScreen({ navigation }: Props) {
  const { token } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
      await tasksApi.createTask(token, {
        title: values.title,
        description: values.description,
        status: values.status,
        dueDate: values.dueDate || undefined,
      });
      navigation.goBack();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <TaskForm
      submitLabel="Create task"
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      error={error}
    />
  );
}
