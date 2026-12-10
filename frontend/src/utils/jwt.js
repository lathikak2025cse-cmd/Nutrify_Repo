export const TOKEN_STORAGE_KEY = 'nutrify_token';

/**
 * Decodes JWT payload ({ id, role, email, iat }) signed by index.js /login.
 * Returns null if token is missing or malformed.
 */
export function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const parsed = JSON.parse(jsonPayload);
    if (!parsed || !parsed.id) return null;
    return parsed;
  } catch {
    return null;
  }
}
