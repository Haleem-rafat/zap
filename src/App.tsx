import useSWR from 'swr';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GoSidebarCollapse } from 'react-icons/go';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { Navigate, Outlet, useLoaderData, useLocation, useSearchParams } from 'react-router-dom';
import { UserLoginDropDowen } from '@UI/index';

import { ROUTES } from '@constants/routes';
import { useAppSelector } from '@hooks';
import profileService from '@services/profile.service';
import { IProfile } from '@servicesTypes/profile.types';
import SidebarLayouts from './shared/Layouts/SidebarLayouts';
import { selectAuth } from './store/slices/auth.slice';
import useOffline from './hooks/useOffline';
import NoInternet from './shared/Layouts/NoInternet';
import { EPermissionAction, EPermissionRole, usePermission } from './hooks/usePermission';

const App = (): React.ReactElement => {
  const { i18n } = useTranslation();
  const auth = useAppSelector(selectAuth);
  const { isOffline } = useOffline();
  const { isLoggedIn } = useLoaderData() as { isLoggedIn: boolean };
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [_, setSearchParams] = useSearchParams();
  const location = useLocation();

  const canRead = usePermission({
    role: EPermissionRole.ADMINS,
    action: EPermissionAction.READ,
  });

  const { _id } = JSON.parse(localStorage.getItem('zap-user'));

  const { data: adminInfo } = useSWR(['admin-profile'], () =>
    canRead
      ? _id && profileService.getAdminInfo(_id).then(({ payload }) => payload?.data as IProfile)
      : undefined
  );

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
  }, [i18n.language]);

  if (isOffline) return <NoInternet />;

  if (!isLoggedIn) return <Navigate to={ROUTES.SIGNIN} />;

  return (
    <div>
      <div className="fixed z-10 flex w-full bg-white py-6 pl-0 sm:flex-row sm:items-center md:pl-[270px]">
        <div className="flex w-full justify-between gap-2">
          <div className="px-4 md:hidden">
            <button
              type="button"
              className=" flex h-10 w-10 items-center justify-center rounded-md bg-primary-Variant text-white sm:mt-0"
              onClick={() => setSidebarOpen(true)}>
              <GoSidebarCollapse size={25} />
            </button>
          </div>
          <div className="flex w-full flex-col-reverse justify-between gap-4 sm:flex-row">
            <div className="mx-8 flex h-auto w-auto items-center overflow-hidden rounded-xl bg-[#F6F6F696] px-2 sm:h-[44px] md:w-[444px] ">
              <HiOutlineMagnifyingGlass size={20} />
              <input
                onChange={(e) => setSearchParams({ search: e?.target?.value })}
                placeholder="Search"
                className="flex-grow border-none bg-transparent outline-0 ring-0 focus-within:ring-0"
              />
            </div>
            <div className="hidden sm:block">
              <UserLoginDropDowen
                name={`${auth?.firstName} ${auth?.lastName}`}
                imag={adminInfo?.profilePictureUrl || auth?.profilePictureUrl}
                email={auth?.email}
              />
            </div>
          </div>
        </div>
      </div>
      <SidebarLayouts isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="ml-0 flex h-[100vh] grow flex-col gap-3 overflow-y-scroll bg-background px-4 pt-32 sm:px-12 md:ml-[270px]">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
