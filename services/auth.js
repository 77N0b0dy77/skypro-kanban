
import { TOKEN_KEY, USER_KEY } from "./http";

const API_URL = "https://wedev-api.sky.pro/api";

async function authRequest(endpoint, body) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.message || data?.error || "Ошибка авторизации"
    );
  }

  return data.user;
}

function persistUser(user) {
  if (!user?.token) {
    throw new Error("Сервер не вернул токен авторизации.");
  }

  localStorage.setItem(TOKEN_KEY, user.token);
  localStorage.setItem(
    USER_KEY,
    JSON.stringify({
      id: user.id,
      name: user.name,
      login: user.login,
    })
  );

  return user;
}

export async function registerUser({ name, login, password }) {
  const user = await authRequest("/user", {
    name,
    login,
    password,
  });

  return persistUser(user);
}

export async function loginUser({ login, password }) {
  const user = await authRequest("/user/login", {
    login,
    password,
  });

  return persistUser(user);
}

export function getStoredUser() {
  const token = localStorage.getItem(TOKEN_KEY);
  const rawUser = localStorage.getItem(USER_KEY);

  if (!token || !rawUser) return null;

  try {
    const user = JSON.parse(rawUser);
    return user?.login ? user : null;
  } catch {
    clearAuth();
    return null;
  }
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
