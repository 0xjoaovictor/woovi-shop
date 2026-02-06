import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import PrivateRoute from '@components/PrivateRoute/PrivateRoute';

const renderWithRouter = (
  initialPath: string,
  requireAdmin = false,
) => {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route
          path="/protected"
          element={
            <PrivateRoute requireAdmin={requireAdmin}>
              <div>Protected Content</div>
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<div>Login Page</div>} />
        <Route path="/products" element={<div>Products Page</div>} />
      </Routes>
    </MemoryRouter>
  );
};

describe('PrivateRoute', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (localStorage.getItem as jest.Mock).mockReturnValue(null);
  });

  describe('authentication check', () => {
    it('should render children when user is authenticated', () => {
      (localStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key === 'authToken') return 'valid-token';
        if (key === 'user') return JSON.stringify({ role: 'CUSTOMER' });
        return null;
      });

      renderWithRouter('/protected');

      expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });

    it('should redirect to login when user is not authenticated', () => {
      (localStorage.getItem as jest.Mock).mockReturnValue(null);

      renderWithRouter('/protected');

      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
      expect(screen.getByText('Login Page')).toBeInTheDocument();
    });
  });

  describe('admin role check', () => {
    it('should render children when admin user accesses admin route', () => {
      (localStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key === 'authToken') return 'valid-token';
        if (key === 'user') return JSON.stringify({ role: 'ADMIN' });
        return null;
      });

      renderWithRouter('/protected', true);

      expect(screen.getByText('Protected Content')).toBeInTheDocument();
    });

    it('should redirect non-admin to products page', () => {
      (localStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key === 'authToken') return 'valid-token';
        if (key === 'user') return JSON.stringify({ role: 'CUSTOMER' });
        return null;
      });

      renderWithRouter('/protected', true);

      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
      expect(screen.getByText('Products Page')).toBeInTheDocument();
    });

    it('should redirect to login when no user data in localStorage', () => {
      (localStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key === 'authToken') return 'valid-token';
        if (key === 'user') return null;
        return null;
      });

      renderWithRouter('/protected', true);

      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
      expect(screen.getByText('Products Page')).toBeInTheDocument();
    });

    it('should redirect to login when user JSON is invalid', () => {
      (localStorage.getItem as jest.Mock).mockImplementation((key: string) => {
        if (key === 'authToken') return 'valid-token';
        if (key === 'user') return 'invalid-json{{{';
        return null;
      });

      renderWithRouter('/protected', true);

      expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
      expect(screen.getByText('Login Page')).toBeInTheDocument();
    });
  });
});
