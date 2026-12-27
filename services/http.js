import axios from "axios";

export const TOKEN_KEY = "skypro-kanban-token";
export const USER_KEY = "skypro-kanban-user";

export const http = axios.create({
  baseURL: "https://wedev-api.sky.pro/api",
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function getApiError(error) {
  if (error?.response) {
    return error.response.data?.error
      || error.response.data?.message
      || `Ошибка сервера (${error.response.status})`;
  }
  if (error?.request) return "Не удалось связаться с сервером. Проверьте подключение к интернету.";
  return error?.message || "Произошла неизвестная ошибка.";
}