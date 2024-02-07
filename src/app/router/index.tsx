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
import Verification from '@/modules/Auth/Verification';
import Category from '@/modules/Category/Category';
import ClinicsList from '@/modules/Clinics/ClinicsList';
import ClinicsDetails from '@/modules/Clinics/_View/ClinicsDetails';
import Dashboard from '@/modules/Dashboard/Dashboard';
import OffersList from '@/modules/Offers/OffersList';
import OfferDetails from '@/modules/Offers/_View/OfferDetails';
import OrdersList from '@/modules/Orders/OrdersList';
import OrderDetails from '@/modules/Orders/_View/OrderDetails';
import Products from '@/modules/Products/ProductsList';
import ProductDetailsBundle from '@/modules/Products/_Components/_View/ProductDetailsBundle';
import Roles from '@/modules/Roles/Roles';
import Setting from '@/modules/Setting/Setting';
import UsersList from '@/modules/Users/Users';
import UsersDetails from '@/modules/Users/_Views/UsersDetails';
import MobileFaild from '@/shared/Layouts/MobilePaymnetScreens/MobileFaild';
import MobileSuscess from '@/shared/Layouts/MobilePaymnetScreens/MobileSuscess';
import NoAcsess from '@/shared/Layouts/NoAcsess';
import EvevntList from '@/modules/Events/EvevntList';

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
    errorElement: <ErrorBoundary isRoot />,
    loader: async (): TLoginLoader => ({ isLoggedIn: await authService.isLoggedIn() }),
    element: (
      <ProtectedRoute>
        <App />
      </ProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.FORBIDDEN,
        element: <NoAcsess />,
      },
      {
        path: ROUTES.DASHBOARD,
        element: <Dashboard />,
      },
      {
        path: ROUTES.USERS,
        element: <UsersList />,
      },
      {
        path: ROUTES.USER_DETAILS,
        element: <UsersDetails />,
      },
      {
        path: ROUTES.CLINICS,
        element: <ClinicsList />,
      },
      {
        path: ROUTES.CLINICS_DETAILS,
        element: <ClinicsDetails />,
      },
      {
        path: ROUTES.ORDERS,
        element: <OrdersList />,
      },
      {
        path: ROUTES.ORDERS_DETAILS,
        element: <OrderDetails />,
      },
      {
        path: ROUTES.CATEGORY,
        element: <Category />,
      },
      {
        path: ROUTES.PRODUCT,
        element: <Products />,
      },
      {
        path: ROUTES.PRODUCT_BUNDLE_DETAILS,
        element: <ProductDetailsBundle />,
      },
      {
        path: ROUTES.OFFERS,
        element: <OffersList />,
      },
      {
        path: ROUTES.OFFERS_DETAILS,
        element: <OfferDetails />,
      },
      {
        path: ROUTES.EVENT,
        element: <EvevntList />,
      },

      {
        path: ROUTES.ROLES,
        element: <Roles />,
      },
      {
        path: ROUTES.ADMINS,
        element: <Admins />,
      },
      {
        path: ROUTES.SETTING,
        element: <Setting />,
      },
    ],
  },
  {
    path: ROUTES.MOBILE_SUCCESS,
    element: <MobileSuscess />,
  },
  {
    path: ROUTES.MOBILE_FAILD,
    element: <MobileFaild />,
  },
]);
