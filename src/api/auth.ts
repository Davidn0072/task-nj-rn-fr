import {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from '../types/auth';
import { apiRequest } from './client';

export function login(payload: LoginPayload): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: payload,
  });
}

export function register(payload: RegisterPayload): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: payload,
  });
}

export function getMe(token: string): Promise<User> {
  return apiRequest<User>('/auth/me', { token });
}
