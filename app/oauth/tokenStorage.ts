import * as SecureStore from 'expo-secure-store';

export async function saveTokens(tokens: {
  accessToken: string;
  idToken: string;
  refreshToken?: string;
}) {
  await SecureStore.setItemAsync('accessToken', tokens.accessToken);
  await SecureStore.setItemAsync('idToken', tokens.idToken);

  if (tokens.refreshToken) {
    await SecureStore.setItemAsync(
      'refreshToken',
      tokens.refreshToken
    );
  }
}

export async function clearTokens() {
  await SecureStore.deleteItemAsync('accessToken');
  await SecureStore.deleteItemAsync('idToken');
  await SecureStore.deleteItemAsync('refreshToken');
}

export async function getStoredTokens() {
  const [accessToken, refreshToken] = await Promise.all([
    SecureStore.getItemAsync('accessToken'),
    SecureStore.getItemAsync('refreshToken'),
  ]);

  return { accessToken, refreshToken };
}