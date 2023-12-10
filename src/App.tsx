import { useAppSelector } from '@hooks';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Navigate, Outlet, useLoaderData } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { UserLoginDropDowen } from '@UI/index';
import adminService from '@services/admin.service';
import useSWR from 'swr';
import { selectAuth } from './store/slices/auth.slice';
import SidebarLayouts from './shared/Layouts/SidebarLayouts';
import { IAdmin } from './modules/Admins/_Components/AdminsForm';

const App = (): React.ReactElement => {
  const { i18n } = useTranslation();
  const auth = useAppSelector(selectAuth);

  const { _id } = JSON.parse(localStorage.getItem('zap-user'));
  const {
    data: adminData,
    isLoading: adminIsloading,
    mutate: adminDataMutate,
  } = useSWR(['get-admin-byId'], () => {
    adminService.getAdminById(_id).then(({ payload }) => {
      payload.data as IAdmin;
    });
  });
  console.log(adminData);

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
  }, [i18n.language]);

  const { isLoggedIn } = useLoaderData() as { isLoggedIn: boolean };
  if (!isLoggedIn) return <Navigate to={ROUTES.SIGNIN} />;

  return (
    <div>
      <SidebarLayouts />
      <div className="ml-[270px] flex justify-end bg-white py-6">
        <div>
          <UserLoginDropDowen
            name={`${auth?.firstName} ${auth?.lastName}`}
            imag={''}
            email={auth?.email}
          />
        </div>
      </div>
      <div className="ml-[270px] flex h-[100vh] grow flex-col gap-3 bg-background px-12">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
