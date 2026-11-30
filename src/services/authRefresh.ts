import type {
  BaseQueryApi,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query';
import { config } from '../config';
import type { AuthTokens } from './tokenStorage';

/**
 * Pluggable token refresh. Adapt the request body / response mapping to your
 * backend. Set AUTH_REFRESH_PATH in your .env file to enable it; when it is
 * empty, any 401 logs the user out.
 */
export const refreshTokens = async (
  refreshToken: string,
  rawBaseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>,
  api: BaseQueryApi,
  extraOptions: object,
): Promise<AuthTokens | null> => {
  if (!config.authRefreshPath) {
    return null;
  }
  const result = await rawBaseQuery(
    { url: config.authRefreshPath, method: 'POST', body: { refreshToken } },
    api,
    extraOptions,
  );
  const data = result.data as Partial<AuthTokens> | undefined;
  if (!data?.accessToken) {
    return null;
  }
  return {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken ?? refreshToken,
  };
};
