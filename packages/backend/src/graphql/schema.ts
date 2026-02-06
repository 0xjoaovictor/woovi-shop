import {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLString,
  GraphQLNonNull,
  GraphQLInt,
  GraphQLFloat,
  GraphQLBoolean,
  GraphQLList,
  GraphQLEnumType,
  GraphQLInputObjectType,
  GraphQLID,
} from 'graphql';
import {
  connectionDefinitions,
  connectionArgs,
  connectionFromArray,
  globalIdField,
  nodeDefinitions,
  fromGlobalId,
} from 'graphql-relay';
import crypto from 'crypto';
import mongoose from 'mongoose';
import User, { UserRole } from '@models/User/User.model';
import Product from '@models/Product/Product.model';
import Order, { OrderStatus } from '@models/Order/Order.model';
import logger from '@utils/logger';
import { generateToken } from '@utils/auth';
import { requireAuth, requireAdmin, AuthContext } from '@middlewares/auth/auth.middleware';
import { createPixCharge } from '@services/woovi/woovi.service';
import { getCachedProduct, cacheProduct, invalidateProductCache } from '@services/cache/cache.service';
import type { DataLoaders } from './loaders';

// Constants
const PIX_EXPIRATION_MINUTES = 30;
const PIX_EXPIRATION_MS = PIX_EXPIRATION_MINUTES * 60 * 1000;

// GraphQL context type
interface GraphQLContext extends AuthContext {
  req: unknown;
  res: unknown;
  loaders?: DataLoaders;
}

// Node interface for Relay (uses DataLoaders when available for batched lookups)
const { nodeInterface, nodeField, nodesField } = nodeDefinitions(
  async (globalId, context: GraphQLContext) => {
    const { type, id } = fromGlobalId(globalId);
    const loaders = context?.loaders;

    if (type === 'User') {
      return loaders?.userLoader ? await loaders.userLoader.load(id) : await User.findById(id);
    } else if (type === 'Product') {
      return loaders?.productLoader ? await loaders.productLoader.load(id) : await Product.findById(id);
    } else if (type === 'Order') {
      return loaders?.orderLoader ? await loaders.orderLoader.load(id) : await Order.findById(id);
    }
    return null;
  },
  (obj) => {
    if (obj instanceof User) {
      return 'User';
    } else if (obj instanceof Product) {
      return 'Product';
    } else if (obj instanceof Order) {
      return 'Order';
    }
    return undefined;
  }
);

// Enums
const UserRoleEnum = new GraphQLEnumType({
  name: 'UserRole',
  values: {
    ADMIN: { value: UserRole.ADMIN },
    CUSTOMER: { value: UserRole.CUSTOMER },
  },
});

const OrderStatusEnum = new GraphQLEnumType({
  name: 'OrderStatus',
  values: {
    PENDING: { value: OrderStatus.PENDING },
    WAITING_PAYMENT: { value: OrderStatus.WAITING_PAYMENT },
    PAID: { value: OrderStatus.PAID },
    EXPIRED: { value: OrderStatus.EXPIRED },
    CANCELLED: { value: OrderStatus.CANCELLED },
    REFUNDED: { value: OrderStatus.REFUNDED },
  },
});

// Helper to safely convert Date to ISO string
const dateToString = (date: Date | string | null | undefined): string | null => {
  if (!date) return null;
  if (date instanceof Date) return date.toISOString();
  return String(date);
};

// User Type
const UserType: GraphQLObjectType = new GraphQLObjectType({
  name: 'User',
  interfaces: [nodeInterface],
  fields: () => ({
    id: globalIdField('User'),
    _id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) },
    role: { type: new GraphQLNonNull(UserRoleEnum) },
    phone: { type: GraphQLString },
    isActive: { type: new GraphQLNonNull(GraphQLBoolean) },
    createdAt: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (user) => dateToString(user.createdAt) || new Date().toISOString(),
    },
  }),
});

// Product Type
const ProductType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Product',
  interfaces: [nodeInterface],
  fields: () => ({
    id: globalIdField('Product'),
    _id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    description: { type: new GraphQLNonNull(GraphQLString) },
    price: { type: new GraphQLNonNull(GraphQLFloat) },
    imageUrl: { type: GraphQLString },
    stock: { type: new GraphQLNonNull(GraphQLInt) },
    category: { type: new GraphQLNonNull(GraphQLString) },
    isActive: { type: new GraphQLNonNull(GraphQLBoolean) },
    slug: { type: new GraphQLNonNull(GraphQLString) },
    inStock: { type: new GraphQLNonNull(GraphQLBoolean) },
    createdAt: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (product) => dateToString(product.createdAt) || new Date().toISOString(),
    },
    updatedAt: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (product) => dateToString(product.updatedAt) || new Date().toISOString(),
    },
  }),
});

// Order Item Type
const OrderItemType = new GraphQLObjectType({
  name: 'OrderItem',
  fields: () => ({
    product: { type: new GraphQLNonNull(GraphQLID) },
    productName: { type: new GraphQLNonNull(GraphQLString) },
    quantity: { type: new GraphQLNonNull(GraphQLInt) },
    price: { type: new GraphQLNonNull(GraphQLFloat) },
    subtotal: { type: new GraphQLNonNull(GraphQLFloat) },
  }),
});

// Order Type
const OrderType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Order',
  interfaces: [nodeInterface],
  fields: () => ({
    id: globalIdField('Order'),
    _id: { type: new GraphQLNonNull(GraphQLID) },
    orderNumber: { type: new GraphQLNonNull(GraphQLString) },
    customer: { type: new GraphQLNonNull(GraphQLID) },
    items: { type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(OrderItemType))) },
    totalAmount: { type: new GraphQLNonNull(GraphQLFloat) },
    status: { type: new GraphQLNonNull(OrderStatusEnum) },
    pixQrCode: { type: GraphQLString },
    pixQrCodeUrl: { type: GraphQLString },
    pixCopyPaste: { type: GraphQLString },
    paidAt: {
      type: GraphQLString,
      resolve: (order) => dateToString(order.paidAt),
    },
    expiresAt: {
      type: GraphQLString,
      resolve: (order) => dateToString(order.expiresAt),
    },
    customerEmail: { type: new GraphQLNonNull(GraphQLString) },
    customerName: { type: new GraphQLNonNull(GraphQLString) },
    createdAt: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (order) => dateToString(order.createdAt) || new Date().toISOString(),
    },
    updatedAt: {
      type: new GraphQLNonNull(GraphQLString),
      resolve: (order) => dateToString(order.updatedAt) || new Date().toISOString(),
    },
  }),
});

// Connections for pagination
const { connectionType: ProductConnection } = connectionDefinitions({
  nodeType: ProductType,
});

const { connectionType: OrderConnection } = connectionDefinitions({
  nodeType: OrderType,
});

// Auth Payload
const AuthPayloadType = new GraphQLObjectType({
  name: 'AuthPayload',
  fields: () => ({
    token: { type: new GraphQLNonNull(GraphQLString) },
    user: { type: new GraphQLNonNull(UserType) },
  }),
});

// Root Query
const RootQuery = new GraphQLObjectType({
  name: 'Query',
  fields: () => ({
    node: nodeField,
    nodes: nodesField,

    // Current user
    me: {
      type: UserType,
      resolve: (_parent: unknown, _args: unknown, context: GraphQLContext) => {
        return context.user;
      },
    },

    // Products with pagination
    products: {
      type: ProductConnection,
      args: {
        ...connectionArgs,
        category: { type: GraphQLString },
        search: { type: GraphQLString },
      },
      resolve: async (_parent: unknown, args: Record<string, string | number | null>) => {
        const filter: Record<string, unknown> = { isActive: true };

        if (args.category) {
          filter.category = args.category;
        }

        if (args.search) {
          filter.$text = { $search: args.search };
        }

        const products = await Product.find(filter).sort({ createdAt: -1 });
        return connectionFromArray(products, args);
      },
    },

    // Single product
    product: {
      type: ProductType,
      args: {
        id: { type: GraphQLID },
        slug: { type: GraphQLString },
      },
      resolve: async (_parent: unknown, args: { id?: string; slug?: string }) => {
        if (args.id) {
          return await Product.findById(args.id);
        } else if (args.slug) {
          // Check Redis cache first for slug-based lookups
          const cached = await getCachedProduct(args.slug);
          if (cached) return cached;

          const product = await Product.findOne({ slug: args.slug, isActive: true });
          if (product) {
            // Cache the plain object (toObject for Mongoose docs, fallback for plain objects)
            const plainProduct = typeof product.toObject === 'function' ? product.toObject() : product;
            await cacheProduct(args.slug, plainProduct);
          }
          return product;
        }
        return null;
      },
    },

    // My orders
    myOrders: {
      type: OrderConnection,
      args: connectionArgs,
      resolve: async (_parent: unknown, args: Record<string, unknown>, context: GraphQLContext) => {
        if (!context.isAuthenticated) {
          throw new Error('Authentication required');
        }

        const orders = await Order.find({ customer: context.user!._id }).sort({ createdAt: -1 });
        return connectionFromArray(orders, args);
      },
    },

    // Single order
    order: {
      type: OrderType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve: async (_parent: unknown, args: { id: string }, context: GraphQLContext) => {
        if (!context.isAuthenticated) {
          throw new Error('Authentication required');
        }

        const order = await Order.findById(args.id);

        if (!order) {
          throw new Error('Order not found');
        }

        // Users can only see their own orders unless they're admin
        if (!context.isAdmin && order.customer.toString() !== context.user!._id.toString()) {
          throw new Error('Unauthorized');
        }

        return order;
      },
    },
  }),
});

// Input Types
const RegisterInputType = new GraphQLInputObjectType({
  name: 'RegisterInput',
  fields: {
    name: { type: new GraphQLNonNull(GraphQLString) },
    email: { type: new GraphQLNonNull(GraphQLString) },
    password: { type: new GraphQLNonNull(GraphQLString) },
    phone: { type: GraphQLString },
    cpf: { type: GraphQLString },
  },
});

const CreateProductInputType = new GraphQLInputObjectType({
  name: 'CreateProductInput',
  fields: {
    name: { type: new GraphQLNonNull(GraphQLString) },
    description: { type: new GraphQLNonNull(GraphQLString) },
    price: { type: new GraphQLNonNull(GraphQLFloat) },
    imageUrl: { type: GraphQLString },
    stock: { type: new GraphQLNonNull(GraphQLInt) },
    category: { type: new GraphQLNonNull(GraphQLString) },
  },
});

const UpdateProductInputType = new GraphQLInputObjectType({
  name: 'UpdateProductInput',
  fields: {
    name: { type: GraphQLString },
    description: { type: GraphQLString },
    price: { type: GraphQLFloat },
    imageUrl: { type: GraphQLString },
    stock: { type: GraphQLInt },
    category: { type: GraphQLString },
    isActive: { type: GraphQLBoolean },
  },
});

const OrderItemInputType = new GraphQLInputObjectType({
  name: 'OrderItemInput',
  fields: {
    productId: { type: new GraphQLNonNull(GraphQLID) },
    quantity: { type: new GraphQLNonNull(GraphQLInt) },
  },
});

// Root Mutation
const RootMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: () => ({
    // Auth mutations
    register: {
      type: AuthPayloadType,
      args: {
        input: { type: new GraphQLNonNull(RegisterInputType) },
      },
      resolve: async (_parent: unknown, { input }: { input: { email: string; name: string; password: string; phone?: string; cpf?: string } }) => {
        const existingUser = await User.findOne({ email: input.email });
        if (existingUser) {
          throw new Error('Email already registered');
        }

        const user = await User.create(input);
        const token = generateToken(user);

        return { token, user };
      },
    },

    login: {
      type: AuthPayloadType,
      args: {
        email: { type: new GraphQLNonNull(GraphQLString) },
        password: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: async (_parent: unknown, { email, password }: { email: string; password: string }) => {
        const user = await User.findOne({ email }).select('+password');

        if (!user) {
          throw new Error('Invalid credentials');
        }

        if (!user.isActive) {
          throw new Error('Account is deactivated');
        }

        if (user.isLocked()) {
          throw new Error('Account is locked due to too many failed login attempts');
        }

        const isValidPassword = await user.comparePassword(password);

        if (!isValidPassword) {
          await user.incrementLoginAttempts();
          throw new Error('Invalid credentials');
        }

        await user.resetLoginAttempts();

        const token = generateToken(user);

        return { token, user };
      },
    },

    // Product mutations (Admin only)
    createProduct: {
      type: ProductType,
      args: {
        input: { type: new GraphQLNonNull(CreateProductInputType) },
      },
      resolve: async (_parent: unknown, { input }: { input: Record<string, unknown> }, context: GraphQLContext) => {
        requireAdmin(context);

        const product = await Product.create({
          ...input,
          createdBy: context.user!._id,
        });

        // Invalidate product caches so listings reflect the new product
        await invalidateProductCache();

        return product;
      },
    },

    updateProduct: {
      type: ProductType,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
        input: { type: new GraphQLNonNull(UpdateProductInputType) },
      },
      resolve: async (_parent: unknown, { id: globalId, input }: { id: string; input: Record<string, unknown> }, context: GraphQLContext) => {
        requireAdmin(context);

        const { id } = fromGlobalId(globalId);
        const product = await Product.findByIdAndUpdate(id, input, {
          new: true,
          runValidators: true,
        });

        if (!product) {
          throw new Error('Product not found');
        }

        // Invalidate product caches after update
        await invalidateProductCache();

        return product;
      },
    },

    deleteProduct: {
      type: GraphQLBoolean,
      args: {
        id: { type: new GraphQLNonNull(GraphQLID) },
      },
      resolve: async (_parent: unknown, { id: globalId }: { id: string }, context: GraphQLContext) => {
        requireAdmin(context);

        const { id } = fromGlobalId(globalId);
        const product = await Product.findByIdAndUpdate(id, { isActive: false });

        // Invalidate product caches after soft delete
        await invalidateProductCache();

        return !!product;
      },
    },

    // Create order with PIX payment (uses MongoDB transactions for atomicity)
    createOrder: {
      type: OrderType,
      args: {
        items: { type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(OrderItemInputType))) },
      },
      resolve: async (_parent: unknown, { items }: { items: Array<{ productId: string; quantity: number }> }, context: GraphQLContext) => {
        requireAuth(context);

        const session = await mongoose.startSession();

        try {
          session.startTransaction();

          // Validate and build order items
          const orderItems = [];
          let totalAmount = 0;

          for (const item of items) {
            const product = await Product.findById(item.productId).session(session);

            if (!product || !product.isActive) {
              throw new Error(`Product ${item.productId} not found or inactive`);
            }

            if (product.stock < item.quantity) {
              throw new Error(`Insufficient stock for ${product.name}`);
            }

            const subtotal = product.price * item.quantity;
            orderItems.push({
              product: product._id,
              productName: product.name,
              quantity: item.quantity,
              price: product.price,
              subtotal,
            });

            totalAmount += subtotal;

            // Decrease stock atomically within the transaction
            await Product.findByIdAndUpdate(
              item.productId,
              { $inc: { stock: -item.quantity } },
              { session }
            );
          }

          // Generate idempotency key and order number (crypto-safe)
          const idempotencyKey = crypto.randomBytes(16).toString('hex');
          const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
          const random = crypto.randomBytes(4).toString('hex').toUpperCase();
          const orderNumber = `ORD-${date}-${random}`;

          // Create order within transaction
          const order = new Order({
            orderNumber,
            customer: context.user!._id,
            items: orderItems,
            totalAmount,
            status: OrderStatus.PENDING,
            idempotencyKey,
            customerEmail: context.user!.email,
            customerName: context.user!.name,
            expiresAt: new Date(Date.now() + PIX_EXPIRATION_MS),
          });

          await order.save({ session });
          await session.commitTransaction();

          // Create PIX charge with Woovi (outside transaction - external API call)
          try {
            const pixCharge = await createPixCharge({
              value: totalAmount,
              correlationID: order.id,
              comment: `Woovi Shop Order #${order.orderNumber}`,
              customer: {
                name: order.customerName,
                email: order.customerEmail,
              },
            });

            // Update order with PIX information
            order.pixQrCode = pixCharge.qrCodeImage;
            order.pixQrCodeUrl = pixCharge.qrCodeImage;
            order.pixCopyPaste = pixCharge.brCode;
            order.wooviCorrelationId = pixCharge.correlationID;
            order.status = OrderStatus.WAITING_PAYMENT;
            order.expiresAt = new Date(Date.now() + PIX_EXPIRATION_MS);

            await order.save();

            logger.info('PIX charge created for order', {
              orderNumber: order.orderNumber,
              correlationID: pixCharge.correlationID,
            });
          } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            logger.error('Failed to create PIX charge, rolling back order', {
              error: errorMessage,
              orderNumber: order.orderNumber,
            });

            // Rollback: Delete order and restore stock
            const rollbackSession = await mongoose.startSession();
            try {
              rollbackSession.startTransaction();
              await Order.findByIdAndDelete(order._id).session(rollbackSession);
              for (const item of items) {
                await Product.findByIdAndUpdate(
                  item.productId,
                  { $inc: { stock: item.quantity } },
                  { session: rollbackSession }
                );
              }
              await rollbackSession.commitTransaction();
            } finally {
              await rollbackSession.endSession();
            }

            throw new Error('Failed to create PIX payment. Please try again.');
          }

          return order;
        } catch (error) {
          await session.abortTransaction();
          throw error;
        } finally {
          await session.endSession();
        }
      },
    },

    // Create order for guest users (no authentication required)
    createGuestOrder: {
      type: OrderType,
      args: {
        items: { type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(OrderItemInputType))) },
        guestEmail: { type: new GraphQLNonNull(GraphQLString) },
        guestName: { type: new GraphQLNonNull(GraphQLString) },
        guestPhone: { type: GraphQLString },
      },
      resolve: async (_parent: unknown, { items, guestEmail, guestName }: { items: Array<{ productId: string; quantity: number }>; guestEmail: string; guestName: string; guestPhone?: string }) => {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(guestEmail)) {
          throw new Error('Invalid email format');
        }

        const session = await mongoose.startSession();

        try {
          session.startTransaction();

          // Validate and build order items
          const orderItems = [];
          let totalAmount = 0;

          for (const item of items) {
            const product = await Product.findById(item.productId).session(session);

            if (!product || !product.isActive) {
              throw new Error(`Product ${item.productId} not found or inactive`);
            }

            if (product.stock < item.quantity) {
              throw new Error(`Insufficient stock for ${product.name}`);
            }

            const subtotal = product.price * item.quantity;
            orderItems.push({
              product: product._id,
              productName: product.name,
              quantity: item.quantity,
              price: product.price,
              subtotal,
            });

            totalAmount += subtotal;

            // Decrease stock atomically within the transaction
            await Product.findByIdAndUpdate(
              item.productId,
              { $inc: { stock: -item.quantity } },
              { session }
            );
          }

          // Generate idempotency key and order number (crypto-safe)
          const idempotencyKey = crypto.randomBytes(16).toString('hex');
          const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
          const random = crypto.randomBytes(4).toString('hex').toUpperCase();
          const orderNumber = `GUEST-${date}-${random}`;

          // Create guest order within transaction
          const order = new Order({
            orderNumber,
            customer: null,
            items: orderItems,
            totalAmount,
            status: OrderStatus.PENDING,
            idempotencyKey,
            customerEmail: guestEmail,
            customerName: guestName,
            isGuestOrder: true,
            expiresAt: new Date(Date.now() + PIX_EXPIRATION_MS),
          });

          await order.save({ session });
          await session.commitTransaction();

          // Create PIX charge with Woovi (outside transaction - external API call)
          try {
            const pixCharge = await createPixCharge({
              value: totalAmount,
              correlationID: order.id,
              comment: `Woovi Shop Order #${order.orderNumber}`,
              customer: {
                name: order.customerName,
                email: order.customerEmail,
              },
            });

            // Update order with PIX information
            order.pixQrCode = pixCharge.qrCodeImage;
            order.pixQrCodeUrl = pixCharge.qrCodeImage;
            order.pixCopyPaste = pixCharge.brCode;
            order.wooviCorrelationId = pixCharge.correlationID;
            order.status = OrderStatus.WAITING_PAYMENT;
            order.expiresAt = new Date(Date.now() + PIX_EXPIRATION_MS);

            await order.save();

            logger.info('PIX charge created for guest order', {
              orderNumber: order.orderNumber,
              correlationID: pixCharge.correlationID,
            });
          } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error';
            logger.error('Failed to create PIX charge for guest order, rolling back', {
              error: errorMessage,
              orderNumber: order.orderNumber,
            });

            // Rollback: Delete order and restore stock
            const rollbackSession = await mongoose.startSession();
            try {
              rollbackSession.startTransaction();
              await Order.findByIdAndDelete(order._id).session(rollbackSession);
              for (const item of items) {
                await Product.findByIdAndUpdate(
                  item.productId,
                  { $inc: { stock: item.quantity } },
                  { session: rollbackSession }
                );
              }
              await rollbackSession.commitTransaction();
            } finally {
              await rollbackSession.endSession();
            }

            throw new Error('Failed to create PIX payment. Please try again.');
          }

          return order;
        } catch (error) {
          await session.abortTransaction();
          throw error;
        } finally {
          await session.endSession();
        }
      },
    },
  }),
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: RootMutation,
});

export default schema;
