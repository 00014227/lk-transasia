const PASSWORD_KEY = "transasia.portal.password";
const SESSION_KEY = "transasia.portal.session";
const UNAUTHENTICATED_SNAPSHOT = "missing:guest";

export function hasWindow() {
  return typeof window !== "undefined";
}

export function getAuthSnapshot() {
  if (!hasWindow()) {
    return UNAUTHENTICATED_SNAPSHOT;
  }

  const hasPassword = window.localStorage.getItem(PASSWORD_KEY) ? "ready" : "missing";
  const isAuthenticated =
    window.localStorage.getItem(SESSION_KEY) === "authenticated" ? "auth" : "guest";

  return `${hasPassword}:${isAuthenticated}`;
}

export function getAuthState() {
  const snapshot = getAuthSnapshot();

  return {
    hasPassword: snapshot.startsWith("ready:"),
    isAuthenticated: snapshot.endsWith(":auth"),
  };
}

export function savePassword(password: string) {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(PASSWORD_KEY, password);
}

export function validatePassword(password: string) {
  if (!hasWindow()) {
    return false;
  }

  return window.localStorage.getItem(PASSWORD_KEY) === password;
}

export function setAuthenticated() {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.setItem(SESSION_KEY, "authenticated");
}

export function logout() {
  if (!hasWindow()) {
    return;
  }

  window.localStorage.removeItem(SESSION_KEY);
}
