const envConfigKeys = {
  // the demo build answers every request from src/mocks, so it needs no server
  base_url:
    import.meta.env.VITE_API_BASE || (import.meta.env.VITE_USE_MOCKS === 'true' ? '/api' : ''),
  enable_rhf: import.meta.env.VITE_RHF_DEV ? JSON.parse(import.meta.env.VITE_RHF_DEV) : false, // react hook form dev tool
};

Object.entries(envConfigKeys).forEach(([key, val]) => {
  if (!val) {
    if (!import.meta.env.PROD)
      return console.error(
        `${key} is not existed, please check the envirnmental variables to fix this error!`
      );
    return console.error(
      'Some configurations are missing, please contact the developers to check!'
    );
  }
});

export default envConfigKeys;
