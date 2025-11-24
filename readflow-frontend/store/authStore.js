import { create } from "zustand";
import agent from "../services/agent";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isCheckingAuth: true,

  register: async (username, email, password) => {
    set({ isLoading: true });
    try {
      const userData = { username, email, password };
      //   console.log("userData", userData);

      const response = await agent.auth.register(userData);
      // If API returns an error message instead of token
      if (!response.token) {
        throw new Error(response.message || "Something went wrong");
      }

      const { token, user } = response;
      await AsyncStorage.setItem("user", JSON.stringify(user));
      await AsyncStorage.setItem("token", token);

      set({ token, user: user, isLoading: false });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      // Capture backend error message (if any)
      let errorMessage = "Something went wrong";

      if (error.response) {
        // The server responded with a status code not in the 2xx range
        errorMessage =
          error.response.data?.message ||
          error.response.data?.error ||
          JSON.stringify(error.response.data) ||
          error.message;
      } else if (error.request) {
        // No response was received
        errorMessage = "No response from server";
      } else {
        // Other errors (like setup/config issues)
        errorMessage = error.message;
      }

      return { success: false, error: errorMessage };
    }
  },
  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const userLoginData = { email, password };

      const response = await agent.auth.login(userLoginData);
      // If API returns an error message instead of token
      if (!response.token) {
        throw new Error(response.message || "Something went wrong");
      }
      const { token, user } = response;
      await AsyncStorage.setItem("user", JSON.stringify(user));
      await AsyncStorage.setItem("token", token);

      set({ token, user: user, isLoading: false });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      // Capture backend error message (if any)
      let errorMessage = "Something went wrong";

      if (error.response) {
        // The server responded with a status code not in the 2xx range
        errorMessage =
          error.response.data?.message ||
          error.response.data?.error ||
          JSON.stringify(error.response.data) ||
          error.message;
      } else if (error.request) {
        // No response was received
        errorMessage = "No response from server";
      } else {
        // Other errors (like setup/config issues)
        errorMessage = error.message;
      }

      return { success: false, error: errorMessage };
    }
  },

  checkAuth: async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      const userJson = await AsyncStorage.getItem("user");
      const user = userJson ? JSON.parse(userJson) : null;

      set({ token, user });
    } catch (error) {
      console.log("Auth check failed", error);
    } finally {
      set({ isCheckingAuth: false });
    }
  },
  logout: async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    set({ token: null, user: null });
  },
}));
