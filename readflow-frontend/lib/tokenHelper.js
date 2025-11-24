import { useAuthStore } from "../store/authStore.js";

export const getToken = () => {
  return useAuthStore.getState().token;
};
