import {
  CreateTaskPayload,
  Task,
  UpdateTaskPayload,
} from '../types/task';
import { apiRequest } from './client';

export function getTasks(token: string): Promise<Task[]> {
  return apiRequest<Task[]>('/tasks', { token });
}

export function getTask(token: string, id: string): Promise<Task> {
  return apiRequest<Task>(`/tasks/${id}`, { token });
}

export function createTask(
  token: string,
  payload: CreateTaskPayload,
): Promise<Task> {
  return apiRequest<Task>('/tasks', {
    method: 'POST',
    body: payload,
    token,
  });
}

export function updateTask(
  token: string,
  id: string,
  payload: UpdateTaskPayload,
): Promise<Task> {
  return apiRequest<Task>(`/tasks/${id}`, {
    method: 'PATCH',
    body: payload,
    token,
  });
}

export function deleteTask(token: string, id: string): Promise<void> {
  return apiRequest<void>(`/tasks/${id}`, {
    method: 'DELETE',
    token,
  });
}
