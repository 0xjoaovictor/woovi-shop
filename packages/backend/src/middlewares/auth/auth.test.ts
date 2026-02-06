import { requireAuth, requireAdmin, AuthContext } from './auth.middleware';
import { UserRole } from '@models/User/User.model';

describe('Auth Middleware', () => {
  describe('requireAuth', () => {
    it('should not throw when user is authenticated', () => {
      const context: AuthContext = {
        user: {
          _id: '507f1f77bcf86cd799439011',
          name: 'Test',
          email: 'test@example.com',
          role: UserRole.CUSTOMER,
        } as any,
        isAuthenticated: true,
        isAdmin: false,
      };

      expect(() => requireAuth(context)).not.toThrow();
    });

    it('should throw when user is not authenticated', () => {
      const context: AuthContext = {
        user: null,
        isAuthenticated: false,
        isAdmin: false,
      };

      expect(() => requireAuth(context)).toThrow('Authentication required');
    });
  });

  describe('requireAdmin', () => {
    it('should not throw when user is admin', () => {
      const context: AuthContext = {
        user: {
          _id: '507f1f77bcf86cd799439011',
          name: 'Admin',
          email: 'admin@example.com',
          role: UserRole.ADMIN,
        } as any,
        isAuthenticated: true,
        isAdmin: true,
      };

      expect(() => requireAdmin(context)).not.toThrow();
    });

    it('should throw when user is authenticated but not admin', () => {
      const context: AuthContext = {
        user: {
          _id: '507f1f77bcf86cd799439011',
          name: 'Customer',
          email: 'customer@example.com',
          role: UserRole.CUSTOMER,
        } as any,
        isAuthenticated: true,
        isAdmin: false,
      };

      expect(() => requireAdmin(context)).toThrow('Admin access required');
    });

    it('should throw when user is not authenticated', () => {
      const context: AuthContext = {
        user: null,
        isAuthenticated: false,
        isAdmin: false,
      };

      expect(() => requireAdmin(context)).toThrow('Authentication required');
    });
  });
});
