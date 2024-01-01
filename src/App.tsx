import { useAppSelector } from '@hooks';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserLoginDropDowen } from '@UI/index';
import { ROUTES } from '@constants/routes';
import adminService from '@services/admin.service';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';
import { Navigate, Outlet, useLoaderData, useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import { BsLayoutSidebarInset } from 'react-icons/bs';
import { GoSidebarCollapse } from 'react-icons/go';
import { IAdmin } from './modules/Admins/_Components/AdminsForm';
import SidebarLayouts from './shared/Layouts/SidebarLayouts';
import { selectAuth } from './store/slices/auth.slice';

const App = (): React.ReactElement => {
  const { i18n } = useTranslation();
  const auth = useAppSelector(selectAuth);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [_, setSearchParams] = useSearchParams();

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
      <SidebarLayouts isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="fixed flex w-full flex-col-reverse items-start justify-between gap-2 bg-white py-6 pl-0 sm:flex-row sm:items-center md:pl-[270px]">
        <div className="mx-8 flex h-auto w-auto items-center overflow-hidden rounded-xl bg-[#F6F6F696] px-2 sm:h-[44px] md:w-[444px] ">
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

      <div className="ml-0 flex h-[100vh] grow flex-col gap-3 overflow-y-scroll bg-background px-4 pt-28 sm:px-12 md:ml-[270px]">
        <div className="md:hidden">
          <button
            type="button"
            className="mt-10 flex h-10 w-10 items-center justify-center rounded-md bg-primary-Variant text-white sm:mt-0"
            onClick={() => setSidebarOpen(true)}>
            <GoSidebarCollapse size={25} />
          </button>
        </div>
        <Outlet />
      </div>
    </div>
  );
};

export default App;
