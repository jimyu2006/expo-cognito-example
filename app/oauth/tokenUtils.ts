// tokenUtils.ts
import { decode as atob } from 'base-64';

export function isJwtExpired(token: string): boolean {
  try {
    const payload = JSON.parse(
      atob(token.split('.')[1])
    );

    const now = Math.floor(Date.now() / 1000);
    return payload.exp < now;
  } catch {
    return true;
  }
}