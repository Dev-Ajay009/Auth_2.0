import axios from "axios";

const protectedPaths = new Set(["/me", "/users"]);
let refreshPromise;

export const httpClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: { Accept: "application/json" },
});

async function refreshSession() {
  const { data } = await axios.post(
    "/api/auth/refresh",
    null,
    { withCredentials: true },
  );
  if (data.sessionExpiresAt && typeof window !== "undefined")
    window.dispatchEvent(
      new CustomEvent("auth:session-renewed", {
        detail: data.sessionExpiresAt,
      }),
    );
}

httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;
    const path = request?.url?.split("?")[0];
    if (
      error.response?.status !== 401 ||
      !protectedPaths.has(path) ||
      request._retry
    )
      return Promise.reject(error);

    request._retry = true;
    refreshPromise ??= refreshSession().finally(() => {
      refreshPromise = undefined;
    });

    try {
      await refreshPromise;
    } catch (refreshError) {
      return Promise.reject(
        refreshError.response?.status === 401 ? error : refreshError,
      );
    }

    return httpClient(request);
  },
);

export function getApiErrorMessage(error) {
  return (
    error.response?.data?.error ||
    error.message ||
    "Something went wrong. Please try again."
  );
}
