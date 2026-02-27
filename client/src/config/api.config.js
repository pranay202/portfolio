// src/config/apiConfig.js
const REGION = localStorage.getItem("region") || "india";

// Define your base URLs
// const API_BASE_URLS = {
//   india: import.meta.env.VITE_API_URL_INDIA,
//   qatar: import.meta.env.VITE_API_URL_QATAR,
// };
const API_BASE_URLS = {
  india: import.meta.env.VITE_API_KEY,
  qatar: import.meta.env.VITE_API_KEY,
};

// Pick the correct base URL depending on selected region
export const API_URL = API_BASE_URLS[REGION];
