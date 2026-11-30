import * as Keychain from 'react-native-keychain';

/**
 * Secure token persistence (iOS Keychain / Android Keystore).
 * Tokens are stored together as one JSON blob under a dedicated service.
 */

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string | null;
}

const SERVICE = 'rnboilerplate.auth';
const USERNAME = 'session';

export const tokenStorage = {
  async load(): Promise<AuthTokens | null> {
    try {
      const creds = await Keychain.getGenericPassword({ service: SERVICE });
      if (!creds) {
        return null;
      }
      const parsed = JSON.parse(creds.password) as AuthTokens;
      return parsed?.accessToken ? parsed : null;
    } catch {
      return null;
    }
  },

  async save(tokens: AuthTokens): Promise<void> {
    await Keychain.setGenericPassword(USERNAME, JSON.stringify(tokens), {
      service: SERVICE,
      accessible: Keychain.ACCESSIBLE.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
    });
  },

  async clear(): Promise<void> {
    await Keychain.resetGenericPassword({ service: SERVICE });
  },
};
