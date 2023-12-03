import MainSidebar from '@UI/MainSidebar/MainSidebar';
import SidebarItem from '@UI/SidebarItem/SidebarItem';
import { sidebarItems } from '@app/router/sidebar-items';
import { ROUTES } from '@constants/routes';
import { useAppSelector } from '@hooks';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate, Outlet } from 'react-router-dom';

import { selectAuth } from './store/slices/auth.slice';

const App = (): React.ReactElement => {
  const { i18n } = useTranslation();
  const auth = useAppSelector(selectAuth);

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
  }, [i18n.language]);

  return <div>blaaa</div>;
};

export default App;
