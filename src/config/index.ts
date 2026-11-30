import Config from 'react-native-config';

/**
 * Typed, validated app configuration read from the active .env file
 * (react-native-config). Every value has a safe default so the boilerplate
 * runs out of the box against JSONPlaceholder.
 *
 * Pick the env file per build:
 *   iOS:     Debug -> .env.development, Release -> .env.production (ios/Podfile)
 *   Android: debug -> .env.development, release -> .env.production (android/app/build.gradle)
 *   Other:   ENVFILE=.env.staging npm run android
 */

export type AppEnv = 'development' | 'staging' | 'production';

const APP_ENVS: readonly AppEnv[] = ['development', 'staging', 'production'];

const DEFAULT_API_BASE_URL = 'https://jsonplaceholder.typicode.com';
const DEFAULT_TIMEOUT_MS = 15000;

const readEnv = (): AppEnv => {
  const value = Config.APP_ENV;
  return value && APP_ENVS.includes(value) ? value : 'development';
};

const readNumber = (value: string | undefined, fallback: number): number => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

const trimSlash = (url: string) => url.replace(/\/+$/, '');

export const config = {
  appEnv: readEnv(),
  apiBaseUrl: trimSlash(Config.API_BASE_URL || DEFAULT_API_BASE_URL),
  apiTimeoutMs: readNumber(Config.API_TIMEOUT_MS, DEFAULT_TIMEOUT_MS),
  /** Relative refresh path, or null when token refresh is disabled. */
  authRefreshPath: Config.AUTH_REFRESH_PATH?.trim() || null,
} as const;

export const isProduction = config.appEnv === 'production';

/** @deprecated Use `config.apiBaseUrl`. Kept for backward compatibility. */
export const API_BASE_URL = config.apiBaseUrl;
