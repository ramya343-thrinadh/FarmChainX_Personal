import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type Role = "farmer" | "consumer" | "admin";

type User = {
  name: string;
  role: Role;
  email: string;
};

type AuthContextValue = {
  user: User | null;
  login: (user: User, password: string) => { success: boolean; message?: string };
  logout: () => void;
  register: (user: User, password: string) => { success: boolean; message?: string };
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Store users in localStorage
  const getUsers = () => {
    const users = localStorage.getItem("farmchainx_users");
    return users ? (JSON.parse(users) as any[]) : [];
  };
  const setUsers = (users: any[]) => {
    localStorage.setItem("farmchainx_users", JSON.stringify(users));
  };

  // Register user only if email is unique
  const register = (newUser: User, password: string) => {
    const users = getUsers();
    if (users.some((u) => u.email === newUser.email)) {
      return { success: false, message: "Email already registered" };
    }
    setUsers([...users, { ...newUser, password }]);
    setUser(newUser);
    return { success: true };
  };

  // Login only if email exists and password matches
  const login = (loginUser: User, password: string) => {
    const users = getUsers();
    const found = users.find((u: any) => u.email === loginUser.email && u.password === password);
    if (found) {
      setUser(found);
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      register,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
