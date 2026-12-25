
import axios from "axios";

export const TOKEN_KEY = "token";
export const USER_KEY = "user";

export const http = axios.create({
  baseURL: "https://wedev-api.sky.pro/api",
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getApiError(error) {
  const message =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message;

  if (typeof message === "string") {
    return message;
  }

  if (message != null) {
    try {
      return JSON.stringify(message);
    } catch {
      return "Произошла ошибка. Попробуйте ещё раз.";
    }
  }

  return "Произошла ошибка. Попробуйте ещё раз.";
}

export default http;
