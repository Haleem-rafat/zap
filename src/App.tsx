import { useAppSelector } from '@hooks';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { Navigate, useLoaderData } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import { selectAuth } from './store/slices/auth.slice';

const App = (): React.ReactElement => {
  const { i18n } = useTranslation();
  const auth = useAppSelector(selectAuth);

  const { isLoggedIn } = useLoaderData() as { isLoggedIn: boolean };

  useEffect(() => {
    document.documentElement.dir = i18n.dir();
  }, [i18n.language]);

  if (!isLoggedIn) return <Navigate to={ROUTES.SIGNIN} />;

  return <div>blaaa</div>;
};

export default App;
