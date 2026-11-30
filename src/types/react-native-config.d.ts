declare module 'react-native-config' {
  export interface NativeConfig {
    APP_ENV?: 'development' | 'staging' | 'production';
    API_BASE_URL?: string;
    API_TIMEOUT_MS?: string;
    AUTH_REFRESH_PATH?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
