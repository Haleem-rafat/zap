import { ROUTES } from '@constants/routes';
import authService from '@services/auth.service';
import { createBrowserRouter } from 'react-router-dom';

import { ProtectedRoute } from './protected-route';
import App from '@/App';
import ForgotPassword from '@/modules/Auth/ForgotPassword';
import ResetYourPassword from '@/modules/Auth/ResetYourPassword';
import SignIn from '@/modules/Auth/SignIn';
import ErrorBoundary from '@/shared/Layouts/ErrorBoundary';

import Admins from '@/modules/Admins/Admins';
import Roles from '@/modules/Roles/Roles';
import Users from '@/modules/Users/Users';
import Verification from '@/modules/Auth/Verification';
import Category from '@/modules/Category/Category';

type TLoginLoader = Promise<{
  isLoggedIn: boolean;
}>;

export const router = createBrowserRouter([
  {
    path: ROUTES.SIGNIN,
    element: <SignIn />,
  },
  {
    path: ROUTES.FORGOTPASSWORD,
    element: <ForgotPassword />,
  },
  {
    path: ROUTES.VERIFICATION,
    element: <Verification />,
  },
  {
    path: ROUTES.RESETPASSWORD,
    element: <ResetYourPassword />,
  },
  {
    path: ROUTES.MAIN,
    loader: async (): TLoginLoader => ({ isLoggedIn: await authService.isLoggedIn() }),
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    errorElement: <ErrorBoundary isRoot />,
    children: [
      {
        path: ROUTES.CATEGORY,
        element: <Category />,
      },
      {
        path: ROUTES.USERS,
        element: <Users />,
      },
      {
        path: ROUTES.ROLES,
        element: <Roles />,
      },
      {
        path: ROUTES.ADMINS,
        element: <Admins />,
      },
    ],
  },
]);
