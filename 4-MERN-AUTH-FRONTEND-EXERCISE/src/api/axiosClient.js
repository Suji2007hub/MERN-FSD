import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: { "Content-Type": "application/json" }
});

let unauthorizedHandler = () => {};

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const skipAuthRedirect = error.config?.skipAuthRedirect;
    if (status === 401 && !skipAuthRedirect) {
      unauthorizedHandler();
    }
    return Promise.reject(error);
  }
);

export default axiosClient;