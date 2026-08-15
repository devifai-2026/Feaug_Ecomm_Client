// utils/axiosInstance.js
import axios from "axios";

import { BASE_URL } from "../environments";

const axiosInstance = axios.create({
  // Shares one origin with the apiCall helper. These used to disagree —
  // 127.0.0.1 here vs localhost there — which are distinct origins to the
  // browser for cookies and CORS.
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper to get token from user object in localStorage
const getToken = () => {
  try {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      return user.token;
    }
  } catch (error) {
    console.error("Error parsing user from localStorage:", error);
  }
  return null;
};

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add Guest ID from localStorage
    const guestId = localStorage.getItem('guestId');
    if (guestId) {
      config.headers['x-guest-id'] = guestId;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle errors globally
    const isLoginRequest = error.config?.url?.includes("/auth/login");
    const isPasswordReset = error.config?.url?.includes("/auth/reset-password") || error.config?.url?.includes("/auth/forgot-password");

    if (error.response?.status === 401 && !isLoginRequest && !isPasswordReset) {
      // Clear user data and redirect to login only if it's NOT a login request
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      localStorage.removeItem("isLoggedIn");
      window.dispatchEvent(new Event("userLoginStatusChanged"));

      // Only redirect if not already on login page to avoid infinite loops
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
