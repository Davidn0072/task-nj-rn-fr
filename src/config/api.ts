import Constants from 'expo-constants';
import { Platform } from 'react-native';

function getExpoDevHostIp(): string | null {
  const hostUri =
    Constants.expoGoConfig?.debuggerHost ??
    Constants.expoConfig?.hostUri;

  if (!hostUri) {
    return null;
  }

  return hostUri.split(':')[0] ?? null;
}

const getDefaultApiUrl = (): string => {
  if (Platform.OS === 'web') {
    return 'http://localhost:3000';
  }

  const devHostIp = getExpoDevHostIp();

  if (devHostIp) {
    return `http://${devHostIp}:3000`;
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3000';
  }

  return 'http://localhost:3000';
};

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? getDefaultApiUrl();

if (__DEV__) {
  console.log('[API] Base URL:', API_URL);
}
