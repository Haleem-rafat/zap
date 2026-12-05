import axios, { AxiosInstance } from 'axios';
import { mockAdapter } from './adapter';

// The demo build runs on fake data: VITE_USE_MOCKS=true
export const useMocks = import.meta.env.VITE_USE_MOCKS === 'true';

export const DEMO_CREDENTIALS = { email: 'demo@zap.ae', password: 'Demo@1234' };

export function withMocks(instance: AxiosInstance) {
  if (useMocks) instance.defaults.adapter = mockAdapter;
  return instance;
}

// file uploads PUT to the pre-signed link with the global axios
withMocks(axios);
