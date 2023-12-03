import App from '@/App';
import ErrorBoundary from '@/shared/Layouts/ErrorBoundary';
import authService from '@services/auth.service';
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from './protected-route';

type TLoginLoader = Promise<{
  isLoggedIn: boolean;
}>;

export const router = createBrowserRouter([
  {
    path: '/',
    loader: async (): TLoginLoader => ({ isLoggedIn: await authService.isLoggedIn() }),
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    errorElement: <ErrorBoundary isRoot />,
    children: [
    ],
  },
]);
