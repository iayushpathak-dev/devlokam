// Dashboard auth: users come from env, the session is a signed cookie.
// Uses Web Crypto only, so it works in proxy.js and in server code.
//
// .env.local:
//   DASHBOARD_USERS=user1:password1,user2:password2
//   DASHBOARD_SECRET=<random 64-char hex>

export const SESSION_COOKIE = "devlokam_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

const enc = new TextEncoder();

const toB64Url = (bytes) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
const fromB64Url = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));

// Compare without leaking timing information about where strings differ.
function safeEqual(a, b) {
  const x = enc.encode(String(a));
  const y = enc.encode(String(b));
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

const secret = () => process.env.DASHBOARD_SECRET ?? "";

export function isAuthConfigured() {
  return secret().length >= 32 && getUsers().length > 0;
}

function getUsers() {
  return (process.env.DASHBOARD_USERS ?? "")
    .split(",")
    .map((pair) => pair.trim())
    .filter(Boolean)
    .map((pair) => {
      const i = pair.indexOf(":");
      return { user: pair.slice(0, i).trim(), password: pair.slice(i + 1) };
    })
    .filter((u) => u.user && u.password);
}

// Returns the username when the credentials match, else null.
export function checkCredentials(user, password) {
  let match = null;
  for (const u of getUsers()) {
    // Check every user so timing doesn't reveal which usernames exist.
    if (safeEqual(u.user, user) & safeEqual(u.password, password)) match = u.user;
  }
  return match;
}

async function sign(data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  return toB64Url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(data))));
}

export async function createSessionToken(user) {
  const payload = toB64Url(enc.encode(JSON.stringify({ u: user, exp: Date.now() + SESSION_MAX_AGE * 1000 })));
  return `${payload}.${await sign(payload)}`;
}

// Returns { user } for a valid, unexpired token whose user still exists.
export async function verifySessionToken(token) {
  if (!token || !isAuthConfigured()) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(await sign(payload), signature)) return null;
  try {
    const { u, exp } = JSON.parse(fromB64Url(payload));
    if (typeof exp !== "number" || exp < Date.now()) return null;
    if (!getUsers().some((x) => x.user === u)) return null; // user removed from env
    return { user: u };
  } catch {
    return null;
  }
}
