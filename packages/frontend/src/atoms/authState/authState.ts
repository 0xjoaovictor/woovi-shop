import { atom } from 'recoil';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}

// Initialize from localStorage if available
const getInitialAuth = (): AuthState => {
  const token = localStorage.getItem('authToken');
  const userStr = localStorage.getItem('user');

  if (token && userStr) {
    try {
      const user = JSON.parse(userStr);
      return {
        isAuthenticated: true,
        user,
        token,
      };
    } catch {
      // Invalid data in localStorage
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  }

  return {
    isAuthenticated: false,
    user: null,
    token: null,
  };
};

export const authState = atom<AuthState>({
  key: 'authState',
  default: getInitialAuth(),
});
