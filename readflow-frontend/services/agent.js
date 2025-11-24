import { getToken } from "../lib/tokenHelper.js";
import axios from "axios";

export const BACKEND_URL = process.env.EXPO_PUBLIC_API_URL;

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const responseBody = (response) => response.data;

// Basic request templates
const requests = {
  get: (url, config = {}) => api.get(url, config).then(responseBody),
  post: (url, body, config = {}) =>
    api.post(url, body, config).then(responseBody),
  put: (url, body, config = {}) =>
    api.put(url, body, config).then(responseBody),
  patch: (url, body, config = {}) =>
    api.patch(url, body, config).then(responseBody),
  delete: (url, config = {}) => api.delete(url, config).then(responseBody),
};

const auth = {
  register: (userData) => requests.post("/auth/register", userData),
  login: (userLoginData) => requests.post("/auth/login", userLoginData),
};

const userPost = {
  createPost: async (postData) => {
    const token = getToken();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    return requests.post("/books", postData, config);
  },
  getPosts: async (page, limit) => {
    const token = getToken();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    return requests.get(`/books?page=${page}&limit=${limit}`, config);
  },
  getRecommendedBooks: async () => {
    const token = getToken();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    return requests.get(`/books/user`, config);
  },
  deleteBookPost: async (bookId) => {
    const token = getToken();
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };
    return requests.delete(`/books/${bookId}`, config);
  },
};

const agent = {
  auth,
  userPost,
};
export default agent;
