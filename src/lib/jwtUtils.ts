import { jwtDecode } from "jwt-decode";
/* eslint-disable @typescript-eslint/no-explicit-any */

export function getUserFromToken(
  token: string,
): { name?: string; email?: string; [key: string]: any } | null {
  if (!token) return null;
  try {
    const payload = jwtDecode(token);
    return payload as { name?: string; email?: string; [key: string]: any };
  } catch {
    return null;
  }
}
