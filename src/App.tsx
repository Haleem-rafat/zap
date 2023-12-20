import { useAppSelector } from '@hooks';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Navigate, Outlet, useLoaderData, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { UserLoginDropDowen } from '@UI/index';
import adminService from '@services/admin.service';
import useSWR from 'swr';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { selectAuth } from './store/slices/auth.slice';
import SidebarLayouts from './shared/Layouts/SidebarLayouts';
import { IAdmin } from './modules/Admins/_Components/AdminsForm';

const App = (): React.ReactElement => {
  const { i18n } = useTranslation();
  const auth = useAppSelector(selectAuth);
  const [searchParams, setSearchParams] = useSearchParams();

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

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
  }, [i18n.language]);

  const { isLoggedIn } = useLoaderData() as { isLoggedIn: boolean };
  if (!isLoggedIn) return <Navigate to={ROUTES.SIGNIN} />;

  return (
    <div>
      <SidebarLayouts />
      <div className="fixed  flex w-full items-center justify-between bg-white py-6 pl-[270px]">
        <div className="mx-8 flex h-[44px] w-[444px] items-center overflow-hidden rounded-xl bg-[#F6F6F696] px-2 ">
          <HiOutlineMagnifyingGlass size={20} />
          <input
            onChange={(e) => setSearchParams({ search: e?.target?.value })}
            placeholder="Search"
            className="flex-grow border-none bg-transparent outline-0 ring-0 focus-within:ring-0"
          />
        </div>
        <div>
          <UserLoginDropDowen
            name={`${auth?.firstName} ${auth?.lastName}`}
            imag={''}
            email={auth?.email}
          />
        </div>
      </div>
      <div className="ml-[270px] flex h-[100vh] grow flex-col gap-3 bg-background px-12 pt-28">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
