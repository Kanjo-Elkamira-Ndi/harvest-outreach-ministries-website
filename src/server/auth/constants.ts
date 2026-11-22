/**
 * Session constants shared by the auth module and src/proxy.ts.
 * No server-only import: the proxy needs the cookie name too.
 */

const isProduction = process.env.NODE_ENV === "production";

/** `__Host-` prefix pins the cookie to this exact origin over HTTPS (production only). */
export const SESSION_COOKIE = isProduction ? "__Host-homi_session" : "homi_session";
export const SESSION_COOKIE_SECURE = isProduction;

const DAY = 24 * 60 * 60 * 1000;
/** Sliding idle timeout: a session unused for this long expires. */
export const SESSION_IDLE_MS = 7 * DAY;
/** Absolute lifetime: sessions are never extended beyond this from sign-in. */
export const SESSION_MAX_MS = 30 * DAY;
/** Extend the idle window only once less than this remains (limits DB writes). */
export const SESSION_RENEW_THRESHOLD_MS = SESSION_IDLE_MS / 2;

export const LOGIN_PATH = "/admin/login";
