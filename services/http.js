
import axios from "axios";

export const TOKEN_KEY = "token";
export const USER_KEY = "user";

export const http = axios.create({
  baseURL: "https://wedev-api.sky.pro/api",

  transformRequest: [
    (data) => {
      if (data == null || typeof data === "string") {
        return data;
      }

      return JSON.stringify(data);
    },
  ],
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Запрещаем Axios автоматически добавлять Content-Type.
  config.headers.set("Content-Type", false);

  return config;
});

export function getApiError(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Произошла ошибка. Попробуйте ещё раз."
  );
}

export default http;
