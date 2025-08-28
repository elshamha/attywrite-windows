const ENV = {
  development: {
    API_BASE_URL: 'http://localhost:8001',
  },
  production: {
    API_BASE_URL: 'https://webdream-app.azurewebsites.net',
  }
};

const getEnvVars = () => {
  if (__DEV__) {
    return ENV.development;
  }
  return ENV.production;
};

export default getEnvVars();