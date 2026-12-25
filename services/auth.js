
import { TOKEN_KEY, USER_KEY } from "./http";

const API_URL = "https://wedev-api.sky.pro/api";

async function authRequest(endpoint, body) {
  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "Не удалось связаться с сервером. Проверьте подключение к интернету."
    );
  }

  let data = {};

  try {
    data = await response.json();
  } catch {
    // Сервер мог вернуть пустой ответ или не JSON.
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
      data?.error ||
      "Не удалось выполнить запрос. Попробуйте ещё раз."
    );
  }

  if (!data?.user) {
    throw new Error("Сервер не вернул данные пользователя.");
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
