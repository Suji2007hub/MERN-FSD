import axiosClient from "./axiosClient";

export const authApi = {
  register: (payload) => axiosClient.post("/auth/register", payload, { skipAuthRedirect: true }),
  login: (payload) => axiosClient.post("/auth/login", payload, { skipAuthRedirect: true }),
  me: (skipAuthRedirect = true) => axiosClient.get("/auth/me", { skipAuthRedirect }),
  logout: () => axiosClient.post("/auth/logout", {}, { skipAuthRedirect: true })
};

export function getUserFromResponse(response) {
  const body = response?.data;
  return body?.data?.user ?? body?.user ?? body?.data ?? null;
}

export function getBackendMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error?.response) return "Cannot reach the server. Please try again.";
  return error.response.data?.message || fallback;
}