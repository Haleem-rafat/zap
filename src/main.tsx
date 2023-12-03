import SuspenseLoader from '@UI/Loaders/SuspenseLoader';
import i18n from '@app/locales/i18n';
import { router } from '@app/router';
import { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { SWRConfig } from 'swr';
import { registerSW } from 'virtual:pwa-register';
import { Toaster } from './shadecn/components/ui/toaster';
import { TooltipProvider } from './shadecn/components/ui/tooltip';
import store from './store/store';

import './index.css';

document.querySelector('#loader.ZAP-loader')?.remove();

const root = ReactDOM.createRoot(document.getElementById('root')!);

async function main() {
  // add this to prompt for a refresh
  const updateSW = registerSW({
    onNeedRefresh() {
      if (confirm('New content available. Reload?')) {
        updateSW(true);
      }
    },
  });

  root.render(
    <I18nextProvider i18n={i18n}>
      <Provider store={store}>
        <HelmetProvider>
          <TooltipProvider>
            <SWRConfig
              value={{
                revalidateIfStale: false,
                revalidateOnMount: true,
                revalidateOnFocus: false,
                revalidateOnReconnect: true,
                errorRetryInterval: 2000,
                dedupingInterval: 3000,
                loadingTimeout: 5000,
                errorRetryCount: 3,
              }}>
              <Suspense fallback={<SuspenseLoader />}>
                <RouterProvider router={router} />
              </Suspense>
              <Toaster />
            </SWRConfig>
          </TooltipProvider>
        </HelmetProvider>
      </Provider>
    </I18nextProvider>
  );
}

main();
