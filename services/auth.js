
import { http, TOKEN_KEY, USER_KEY } from "./http";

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
  const { data } = await http.post("/user", {
    name,
    login,
    password,
  });

  return persistUser(data.user);
}

export async function loginUser({ login, password }) {
  const { data } = await http.post("/user/login", {
    login,
    password,
  });

  return persistUser(data.user);
}

export function getStoredUser() {
  const token = localStorage.getItem(TOKEN_KEY);
  const rawUser = localStorage.getItem(USER_KEY);

  if (!token || !rawUser) return null;

  try {
    const user = JSON.parse(rawUser);
    return user && user.login ? user : null;
  } catch {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
