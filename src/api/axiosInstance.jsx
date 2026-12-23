import axios from "axios";

const baseURL = "https://api.vsbauctionhouse.online/api/user";
// const baseURL = "http://192.168.68.101:5006/api/user";
//const baseURL = "http://192.168.1.21:5005/api/user";
//const baseURL = "https://meningococcic-nonperpetually-tabetha.ngrok-free.dev/api/user";
// Create axios instance
const axiosInstance = axios.create({
  baseURL,
  timeout: 10000000,
  headers: {
    "ngrok-skip-browser-warning": "true",
    "Content-Type": "application/json",
  },
});

/* ============================
   REQUEST INTERCEPTOR
============================= */
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/* ============================
   RESPONSE INTERCEPTOR
============================= */
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized – Token expired");
      localStorage.removeItem("token");

    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
