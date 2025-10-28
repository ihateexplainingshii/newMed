import { create } from "zustand";

interface AuthState {
  token: string | null;
  user: { email: string; role: string } | null; // Simplified user object
  isAuthenticated: boolean;
  login: (token: string, user: { email: string; role: string }) => void;
  logout: () => void;
  checkAuth: () => void; // New method
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  // Initialize store by checking localStorage
  checkAuth: () => {
    const storedToken = localStorage.getItem("jwt_token");
    const storedUser = localStorage.getItem("user_data");
    if (storedToken && storedUser) {
      try {
        const user = JSON.parse(storedUser);
        set({ token: storedToken, user, isAuthenticated: true });
      } catch (e) {
        console.error("Failed to parse user data from localStorage", e);
        get().logout(); // Clear invalid data
      }
    }
  },

  login: (token, user) => {
    localStorage.setItem("jwt_token", token);
    localStorage.setItem("user_data", JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("user_data");
    set({ token: null, user: null, isAuthenticated: false });
  },
}));

// Call checkAuth once on store initialization
useAuthStore.getState().checkAuth();