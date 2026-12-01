import axios, { AxiosError } from "axios";

export const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const TOKEN_KEY = "sanad-access-token";

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function apiErrorMessage(error: unknown, fallback = "The request could not be completed.") {
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    const data = error.response?.data as { message?: string | string[]; error?: string } | undefined;

    // Handle specific HTTP status codes
    if (status === 401) {
      return "Your session has expired. Please sign in again.";
    }
    if (status === 403) {
      return "You don't have permission to perform this action.";
    }
    if (status === 404) {
      return "The requested resource was not found.";
    }
    if (status === 409) {
      return "This resource already exists or conflicts with existing data.";
    }
    if (status === 422) {
      return "The data you entered is invalid. Please check your input.";
    }
    if (status === 500) {
      return "Server error. Please try again later or contact support.";
    }
    if (status === 503) {
      return "Service temporarily unavailable. Please try again later.";
    }

    // Use backend error message if available
    if (Array.isArray(data?.message)) return data.message.join(", ");
    if (data?.message) return data.message;
    if (data?.error) return data.error;
  }

  // Handle network errors
  if (error instanceof Error) {
    if (error.message.includes("ECONNREFUSED") || error.message.includes("Network Error")) {
      return "Unable to connect to the server. Please check your internet connection.";
    }
    if (error.message.includes("timeout")) {
      return "Request timed out. Please try again.";
    }
  }

  return fallback;
}
