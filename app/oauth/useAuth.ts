import { useEffect, useState } from 'react';
import * as AuthSession from 'expo-auth-session';
import {
  CLIENT_ID,
  redirectUri,
  discovery,
} from './authConfig';
import {
  saveTokens,
  clearTokens,
  getStoredTokens,
} from './tokenStorage';
import { isJwtExpired } from './tokenUtils';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] =
    useState(false);
  const [loading, setLoading] = useState(true);

  const [request, response, promptAsync] =
    AuthSession.useAuthRequest(
      {
        clientId: CLIENT_ID,
        redirectUri,
        scopes: ['openid', 'email', 'profile'],
        responseType: AuthSession.ResponseType.Code,
        // usePKCE: true,
      },
      discovery
    );

  // ✅ Handle redirect response (login success)
  useEffect(() => {
    if (response?.type !== 'success') return;

    (async () => {
      const tokenResult =
        await AuthSession.exchangeCodeAsync(
          {
            clientId: CLIENT_ID,
            code: response.params.code,
            redirectUri,
            extraParams: {
              code_verifier: request?.codeVerifier!,
            },
          },
          discovery
        );

      await saveTokens({
        accessToken: tokenResult.accessToken!,
        idToken: tokenResult.idToken!,
        refreshToken: tokenResult.refreshToken,
      });

      setIsAuthenticated(true);
    })();
  }, [response]);

  // ✅ Restore session on app start
  useEffect(() => {
    (async () => {
      const { accessToken, refreshToken } =
        await getStoredTokens();

      if (
        accessToken &&
        !isJwtExpired(accessToken)
      ) {
        setIsAuthenticated(true);
        setLoading(false);
        return;
      }

      if (!refreshToken) {
        setIsAuthenticated(false);
        setLoading(false);
        return;
      }

      try {
        const refreshed =
          await AuthSession.refreshAsync(
            {
              clientId: CLIENT_ID,
              refreshToken,
            },
            discovery
          );

        await saveTokens({
          accessToken: refreshed.accessToken!,
          idToken: refreshed.idToken!,
          refreshToken,
        });

        setIsAuthenticated(true);
      } catch {
        await clearTokens();
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async () => {
    await promptAsync();
  };

  const logout = async () => {
    await clearTokens();
    setIsAuthenticated(false);
  };

  return {
    isAuthenticated,
    loading,
    login,
    logout,
  };
}