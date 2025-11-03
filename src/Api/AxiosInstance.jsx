import axios from 'axios';

const AxiosInstance = axios.create({
     baseURL: "http://localhost:8080/api", 
});

// Attach token to every request if it exists
AxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default AxiosInstance;