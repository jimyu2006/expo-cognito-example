// auth.ts
import * as AuthSession from "expo-auth-session";
import * as SecureStore from "expo-secure-store";
import { AUTH_CONFIG } from "../config/authConfig";

// export const redirectUri = AuthSession.makeRedirectUri({
//     useProxy: true,
//     // scheme: "connect-fun",
// });

export const redirectUri = AuthSession.makeRedirectUri();


export const discovery = {
  authorizationEndpoint: `${AUTH_CONFIG.cognitoDomain}/oauth2/authorize`,
  tokenEndpoint: `${AUTH_CONFIG.cognitoDomain}/oauth2/token`,
  revocationEndpoint: `${AUTH_CONFIG.cognitoDomain}/oauth2/revoke`,
};

export const SCOPES = ["openid", "email", "profile"];

export async function saveTokens(tokens: {
  accessToken: string;
  idToken: string;
  refreshToken?: string;
  expiresIn?: number;
}) {
  await SecureStore.setItemAsync("accessToken", tokens.accessToken);
  await SecureStore.setItemAsync("idToken", tokens.idToken);

  if (tokens.refreshToken) {
    await SecureStore.setItemAsync("refreshToken", tokens.refreshToken);
  }
}
