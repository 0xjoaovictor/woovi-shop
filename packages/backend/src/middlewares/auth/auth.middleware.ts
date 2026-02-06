import { Context } from 'koa';
import User, { IUser, UserRole } from '@models/User/User.model';
import { extractTokenFromHeader, verifyToken } from '@utils/auth';
import logger from '@utils/logger';

export interface AuthContext {
  user: IUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

export const getAuthContext = async (ctx: Context): Promise<AuthContext> => {
  const authHeader = ctx.headers.authorization;
  const token = extractTokenFromHeader(authHeader);

  if (!token) {
    return {
      user: null,
      isAuthenticated: false,
      isAdmin: false,
    };
  }

  try {
    const payload = verifyToken(token);

    if (!payload) {
      return {
        user: null,
        isAuthenticated: false,
        isAdmin: false,
      };
    }

    const user = await User.findById(payload.userId);

    if (!user || !user.isActive) {
      return {
        user: null,
        isAuthenticated: false,
        isAdmin: false,
      };
    }

    return {
      user,
      isAuthenticated: true,
      isAdmin: user.role === UserRole.ADMIN,
    };
  } catch (error) {
    logger.error('Error in getAuthContext:', error);
    return {
      user: null,
      isAuthenticated: false,
      isAdmin: false,
    };
  }
};

export const requireAuth = (context: AuthContext): void => {
  if (!context.isAuthenticated) {
    throw new Error('Authentication required');
  }
};

export const requireAdmin = (context: AuthContext): void => {
  requireAuth(context);
  if (!context.isAdmin) {
    throw new Error('Admin access required');
  }
};
