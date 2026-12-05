/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

type RootState = ReturnType<typeof store.getState>;

interface ImportMetaEnv {
  readonly VITE_API_BASE?: string;
  readonly VITE_USE_MOCKS?: string;
}
