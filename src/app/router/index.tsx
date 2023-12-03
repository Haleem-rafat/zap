import authService from '@services/auth.service';
import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { ProtectedRoute } from './protected-route';

import ErrorBoundary from '@/shared/Layouts/ErrorBoundary';
import App from '@/App';
import SignIn from '@/modules/Auth/SignIn';
import ForgotPassword from '@/modules/Auth/ForgotPassword';
import ResetYourPassword from '@/modules/Auth/ResetYourPassword';

type TLoginLoader = Promise<{
  isLoggedIn: boolean;
}>;

export const router = createBrowserRouter([
  {
    path: ROUTES.MAIN,
    loader: async (): TLoginLoader => ({ isLoggedIn: await authService.isLoggedIn() }),
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    errorElement: <ErrorBoundary isRoot />,
    children: [],
  },

  {
    path: ROUTES.SIGNIN,
    element: <SignIn />,
  },
  {
    path: ROUTES.FORGOTPASSWORD,
    element: <ForgotPassword />,
  },
  {
    path: ROUTES.RESETPASSWORD,
    element: <ResetYourPassword />,
  },
]);
