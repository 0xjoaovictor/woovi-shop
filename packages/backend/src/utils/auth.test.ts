import jwt from 'jsonwebtoken';
import { generateToken, verifyToken, extractTokenFromHeader } from './auth';
import config from '@config/config';
import { UserRole } from '@models/User/User.model';

// Mock user object
const mockUser = {
  _id: '507f1f77bcf86cd799439011',
  email: 'test@example.com',
  role: UserRole.CUSTOMER,
  name: 'Test User',
} as any;

describe('Auth Utilities', () => {
  describe('generateToken', () => {
    it('should generate a valid JWT token', () => {
      const token = generateToken(mockUser);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3); // JWT has 3 parts
    });

    it('should include user data in the token payload', () => {
      const token = generateToken(mockUser);
      const decoded = jwt.decode(token) as any;

      expect(decoded.userId).toBe(mockUser._id);
      expect(decoded.email).toBe(mockUser.email);
      expect(decoded.role).toBe(mockUser.role);
    });

    it('should set correct issuer and audience', () => {
      const token = generateToken(mockUser);
      const decoded = jwt.decode(token) as any;

      expect(decoded.iss).toBe('woovi-shop');
      expect(decoded.aud).toBe('woovi-shop-users');
    });

    it('should set an expiration time', () => {
      const token = generateToken(mockUser);
      const decoded = jwt.decode(token) as any;

      expect(decoded.exp).toBeDefined();
      expect(decoded.exp).toBeGreaterThan(Math.floor(Date.now() / 1000));
    });

    it('should generate different tokens for different users', () => {
      const adminUser = {
        ...mockUser,
        _id: '507f1f77bcf86cd799439012',
        email: 'admin@example.com',
        role: UserRole.ADMIN,
      } as any;

      const token1 = generateToken(mockUser);
      const token2 = generateToken(adminUser);

      expect(token1).not.toBe(token2);
    });
  });

  describe('verifyToken', () => {
    it('should verify a valid token and return the payload', () => {
      const token = generateToken(mockUser);
      const payload = verifyToken(token);

      expect(payload).not.toBeNull();
      expect(payload!.userId).toBe(mockUser._id);
      expect(payload!.email).toBe(mockUser.email);
      expect(payload!.role).toBe(mockUser.role);
    });

    it('should return null for an invalid token', () => {
      const payload = verifyToken('invalid-token');

      expect(payload).toBeNull();
    });

    it('should return null for an expired token', () => {
      const expiredToken = jwt.sign(
        { userId: mockUser._id, email: mockUser.email, role: mockUser.role },
        config.jwt.secret,
        { expiresIn: '-1s', issuer: 'woovi-shop', audience: 'woovi-shop-users' },
      );

      const payload = verifyToken(expiredToken);
      expect(payload).toBeNull();
    });

    it('should return null for a token signed with wrong secret', () => {
      const wrongToken = jwt.sign(
        { userId: mockUser._id, email: mockUser.email, role: mockUser.role },
        'wrong-secret',
        { issuer: 'woovi-shop', audience: 'woovi-shop-users' },
      );

      const payload = verifyToken(wrongToken);
      expect(payload).toBeNull();
    });

    it('should return null for a token with wrong issuer', () => {
      const wrongIssuerToken = jwt.sign(
        { userId: mockUser._id, email: mockUser.email, role: mockUser.role },
        config.jwt.secret,
        { issuer: 'wrong-issuer', audience: 'woovi-shop-users' },
      );

      const payload = verifyToken(wrongIssuerToken);
      expect(payload).toBeNull();
    });
  });

  describe('extractTokenFromHeader', () => {
    it('should extract token from a valid Bearer header', () => {
      const token = extractTokenFromHeader('Bearer abc123');

      expect(token).toBe('abc123');
    });

    it('should return null for undefined header', () => {
      const token = extractTokenFromHeader(undefined);

      expect(token).toBeNull();
    });

    it('should return null for empty string', () => {
      const token = extractTokenFromHeader('');

      expect(token).toBeNull();
    });

    it('should return null for header without Bearer prefix', () => {
      const token = extractTokenFromHeader('Token abc123');

      expect(token).toBeNull();
    });

    it('should return null for header with only Bearer keyword', () => {
      const token = extractTokenFromHeader('Bearer');

      expect(token).toBeNull();
    });

    it('should return null for header with extra parts', () => {
      const token = extractTokenFromHeader('Bearer abc 123');

      expect(token).toBeNull();
    });

    it('should handle JWT-format tokens correctly', () => {
      const jwtToken = 'eyJhbGciOiJIUzI1NiJ9.eyJ0ZXN0IjoidHJ1ZSJ9.abc';
      const token = extractTokenFromHeader(`Bearer ${jwtToken}`);

      expect(token).toBe(jwtToken);
    });
  });
});
