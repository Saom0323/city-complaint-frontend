import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const tokens = {
  get access() {
    return localStorage.getItem("access_token");
  },
  get refresh() {
    return localStorage.getItem("refresh_token");
  },
  save(data) {
    localStorage.setItem("access_token", data.access_token);
    localStorage.setItem("refresh_token", data.refresh_token);
  },
  clear() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  },
};

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  if (tokens.access) config.headers.Authorization = `Bearer ${tokens.access}`;
  return config;
});

// AuthContext sets this, so the interceptor can log the user out.
let onSessionExpired = () => {};
export function setSessionExpiredHandler(handler) {
  onSessionExpired = handler;
}

// Requests that fail together share one refresh call.
let refreshing = null;
function refreshTokens() {
  refreshing ??= axios
    .post(`${API_URL}/auth/refresh`, { refresh_token: tokens.refresh })
    .then((response) => tokens.save(response.data))
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

// When the access token has expired, get a new one and send the request again.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;
    const canRetry =
      response?.status === 401 && config.url !== "/auth/login" && !config.retried;
    if (!canRetry || !tokens.refresh) throw error;

    try {
      await refreshTokens();
    } catch (refreshError) {
      // Only a refused token ends the session, not a lost connection.
      if (refreshError.response?.status === 401) {
        tokens.clear();
        onSessionExpired();
      }
      throw refreshError;
    }
    return api({ ...config, retried: true });
  },
);

/** Turn any request error into one sentence for the user. */
export function getErrorMessage(error) {
  if (!error.response) return "Cannot reach the server. Check your connection and try again.";
  const detail = error.response.data?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length) {
    const field = String(detail[0].loc.at(-1)).replaceAll("_", " ");
    return `Check the ${field}: ${detail[0].msg}`;
  }
  return "Something went wrong on the server. Try again in a moment.";
}

export default api;
