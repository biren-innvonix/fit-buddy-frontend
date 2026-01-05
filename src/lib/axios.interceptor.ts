import { BASE_URL, STORAGE_KEYS, SUBFIX } from "./constants";
import axios from "axios";
import Cookies from "js-cookie";
import { ApiError } from "./api.error";

// Create axios instance
export const api = axios.create({
  baseURL: BASE_URL + SUBFIX,
  timeout: 10000,
});

console.log("Axios baseURL:", BASE_URL + SUBFIX);

// REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    // Add auth token to headers
    const token = Cookies.get(STORAGE_KEYS.ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add common headers
    if (!config.headers["Content-Type"])
      config.headers["Content-Type"] = "application/json";
    config.headers["X-Requested-With"] = "XMLHttpRequest";

    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ERR_CANCELED") {
      return Promise.reject(error); // Request was cancelled
    }

    if (error.response) {
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Check if the error came from an API call of Login
          if (error.config.url === "/auth/login") {
            // Throw custom ApiError (HTTP error)
            const customError = new ApiError(
              data?.message || `HTTP Error ${status}`,
              status,
              data,
              false // not a network error
            );
            return Promise.reject(customError);
          }

          // Unauthorized - redirect to login
          Cookies.remove(STORAGE_KEYS.ACCESS_TOKEN);
          window.location.href = "/auth/signin";
          break;

        default:
          console.error(
            `HTTP Error ${status}:`,
            data?.message || "Unknown error"
          );
      }

      // Throw custom ApiError (HTTP error)
      const customError = new ApiError(
        data?.message || `HTTP Error ${status}`,
        status,
        data,
        false // not a network error
      );
      return Promise.reject(customError);
    } else if (error.request) {
      const networkError = new ApiError(
        "Network error",
        0, // or undefined if you prefer
        undefined,
        true // this is a network error
      );
      return Promise.reject(networkError);
    } else {
      console.error("Request setup error:", error.message);
      return Promise.reject(error);
    }
  }
);
