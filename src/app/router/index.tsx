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
import ErrorComponent from '@/shared/Layouts/ErrorComponent';
import EventCategoryList from '@/modules/Events/Category/EventCategoryList';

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
        path: ROUTES.SUPPLIES_DASHBOARD,
        element: <Dashboard />,
      },
      {
        path: ROUTES.SUPPLIES_USERS,
        element: <UsersList />,
      },
      {
        path: ROUTES.SUPPLIES_USER_DETAILS,
        element: <UsersDetails />,
      },
      {
        path: ROUTES.SUPPLIES_CLINICS,
        element: <ClinicsList />,
      },
      {
        path: ROUTES.SUPPLIES_CLINICS_DETAILS,
        element: <ClinicsDetails />,
      },
      {
        path: ROUTES.SUPPLIES_ORDERS,
        element: <OrdersList />,
      },
      {
        path: ROUTES.SUPPLIES_ORDERS_DETAILS,
        element: <OrderDetails />,
      },
      {
        path: ROUTES.SUPPLIES_CATEGORY,
        element: <Category />,
      },
      {
        path: ROUTES.SUPPLIES_PRODUCT,
        element: <Products />,
      },
      {
        path: ROUTES.SUPPLIES_PRODUCT_BUNDLE_DETAILS,
        element: <ProductDetailsBundle />,
      },
      {
        path: ROUTES.SUPPLIES_OFFERS,
        element: <OffersList />,
      },
      {
        path: ROUTES.SUPPLIES_OFFERS_DETAILS,
        element: <OfferDetails />,
      },
      {
        path: ROUTES.EVENT_EVENT_LIST,
        element: <EvevntList />,
      },
      {
        path: ROUTES.EVENT_CATEGORY,
        element: <EventCategoryList />,
      },
      {
        path: ROUTES.MARKETING_MARKETING_LIST,
        element: <ErrorComponent error="soon" />,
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
