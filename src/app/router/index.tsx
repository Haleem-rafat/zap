import { ROUTES } from '@constants/routes';
import authService from '@services/auth.service';
import { Navigate, createBrowserRouter } from 'react-router-dom';

import { ProtectedRoute } from './protected-route';
import App from '@/App';

import ForgotPassword from '@/modules/Auth/ForgotPassword';
import ResetYourPassword from '@/modules/Auth/ResetYourPassword';
import SignIn from '@/modules/Auth/SignIn';
import Verification from '@/modules/Auth/Verification';

import MobileFaild from '@/shared/Layouts/MobilePaymnetScreens/MobileFaild';
import MobileSuscess from '@/shared/Layouts/MobilePaymnetScreens/MobileSuscess';

import ErrorBoundary from '@/shared/Layouts/ErrorBoundary';
import NoAcsess from '@/shared/Layouts/NoAcsess';

import EventCategoryList from '@/modules/Events/Category/EventCategoryList';
import EvevntList from '@/modules/Events/EventlList/EvevntList';
import Category from '@/modules/Supplies/Category/Category';
import ClinicsList from '@/modules/Supplies/Clinics/ClinicsList';
import ClinicsDetails from '@/modules/Supplies/Clinics/_View/ClinicsDetails';
import Dashboard from '@/modules/Supplies/Dashboard/Dashboard';
import OffersList from '@/modules/Supplies/Offers/OffersList';
import OfferDetails from '@/modules/Supplies/Offers/_View/OfferDetails';
import OrdersList from '@/modules/Supplies/Orders/OrdersList';
import OrderDetails from '@/modules/Supplies/Orders/_View/OrderDetails';
import Products from '@/modules/Supplies/Products/ProductsList';
import ProductDetailsBundle from '@/modules/Supplies/Products/_Components/_View/ProductDetailsBundle';
import UsersDetails from '@/modules/Supplies/Users/_Views/UsersDetails';

import EventDetails from '@/modules/Events/EventlList/_View/EventDetails';
import Admins from '@/modules/Management/Admins/Admins';
import Roles from '@/modules/Management/Roles/Roles';
import Setting from '@/modules/Management/Setting/Setting';
import MarktingCategoryList from '@/modules/Markting/Category/MarktingCategoryList';
import RequestList from '@/modules/Markting/Request/RequestList';
import ServiceList from '@/modules/Markting/Service/ServiceList';
import MarktingSubCategoryList from '@/modules/Markting/SubCategory/MarktingSubCategoryList';
import Users from '@/modules/Supplies/Users/Users';
import RequestDetails from '@/modules/Markting/Request/_View/RequestDetails';
import PlansList from '@/modules/Management/Setting/_Components/PlansList';
import LandingPage from '@/modules/LandingPage/LandingPage';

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
    element: <LandingPage />,
  },
  {
    // dashboard pages: their paths are absolute, this layout only guards them
    id: 'dashboard',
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
        element: <Users />,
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
        path: ROUTES.EVENT_EVENT_DETAILS,
        element: <EventDetails />,
      },
      {
        path: ROUTES.EVENT_CATEGORY,
        element: <EventCategoryList />,
      },
      {
        path: ROUTES.MARKETING_CATEGORY,
        element: <MarktingCategoryList />,
      },
      {
        path: ROUTES.MARKETING_SUB_CATEGORY,
        element: <MarktingSubCategoryList />,
      },
      {
        path: ROUTES.MARKETING_SERVICE,
        element: <ServiceList />,
      },
      {
        path: ROUTES.MARKETING_REQUEST,
        element: <RequestList />,
      },
      {
        path: ROUTES.MARKETING_REQUEST_DETAILS,
        element: <RequestDetails />,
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
  {
    path: ROUTES.HOME_LANDINGPAGE,
    element: <Navigate to={ROUTES.MAIN} replace />,
  },
  {
    path: '*',
    element: <Navigate to={ROUTES.MAIN} replace />,
  },
]);
