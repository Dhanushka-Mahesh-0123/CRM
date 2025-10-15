import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

// const api = axios.create({
//   baseURL: "http://localhost:3000/api", // Match your backend port
//   withCredentials: true, // send cookies automatically
//   timeout: 10000, // 10 second timeout
//   headers: {
//     'Content-Type': 'application/json',
//   }
// });

// // Request interceptor to add JWT token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("access_token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // Response interceptor to handle token expiration
// api.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     if (error.response?.status === 401) {
//       // Token expired or invalid
//       localStorage.removeItem("access_token");
//       localStorage.removeItem("user");
//       localStorage.removeItem("role");
      
//       // Redirect to login page
//       window.location.href = "/login";
//     }
//     return Promise.reject(error);
//   }
// );