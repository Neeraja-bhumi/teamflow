
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/users",
});

const PROJECT_API = axios.create({
  baseURL: "http://localhost:8080/api/projects",
});

const TASK_API = axios.create({
  baseURL: "http://localhost:8080/api/projects",
});

const addToken = (config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};

API.interceptors.request.use(addToken);
PROJECT_API.interceptors.request.use(addToken);
TASK_API.interceptors.request.use(addToken);

export { PROJECT_API, TASK_API };

export default API;
