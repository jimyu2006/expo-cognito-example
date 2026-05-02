import * as AuthSession from "expo-auth-session";

export const CLIENT_ID = "32o0fk7bnmui71se59f0tqtqks";

// export const redirectUri = AuthSession.makeRedirectUri();

export const redirectUri = "https://auth.expo.io/@jim.yu/connect-fun";

export const discovery = {
  authorizationEndpoint:
    "https://connect-fun.auth.ap-southeast-2.amazoncognito.com/oauth2/authorize",
  tokenEndpoint:
    "https://connect-fun.auth.ap-southeast-2.amazoncognito.com/oauth2/token",
  revocationEndpoint:
    "https://connect-fun.auth.ap-southeast-2.amazoncognito.com/oauth2/revoke",
};
