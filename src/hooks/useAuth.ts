export const useAuth = () => {
  return {
    isLoading: false,
    isAuthenticated: false,
    // user: { name: "I am Admin", role: "admin" },
    user: { name: "I am User", role: "user" },
  };
};
