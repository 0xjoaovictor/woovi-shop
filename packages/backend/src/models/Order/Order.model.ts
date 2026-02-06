import mongoose, { Document, Schema } from 'mongoose';
import crypto from 'crypto';

export enum OrderStatus {
  PENDING = 'PENDING',
  WAITING_PAYMENT = 'WAITING_PAYMENT',
  PAID = 'PAID',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface IOrder extends Document {
  _id: string;
  orderNumber: string;
  customer: mongoose.Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  status: OrderStatus;

  // PIX Payment Information
  pixQrCode?: string;
  pixQrCodeUrl?: string;
  pixCopyPaste?: string;
  wooviChargeId?: string;
  wooviCorrelationId?: string;

  // Payment tracking
  paidAt?: Date;
  expiresAt?: Date;

  // Idempotency
  idempotencyKey: string;

  // Metadata
  customerEmail: string;
  customerName: string;
  customerCpf?: string;
  isGuestOrder?: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1'],
      validate: {
        validator: Number.isInteger,
        message: 'Quantity must be an integer',
      },
    },
    price: {
      type: Number,
      required: true,
      min: [0, 'Price cannot be negative'],
    },
    subtotal: {
      type: Number,
      required: true,
      min: [0, 'Subtotal cannot be negative'],
    },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },
    customer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: false, // Not required for guest orders
      index: true,
    },
    items: {
      type: [OrderItemSchema],
      required: true,
      validate: {
        validator: function (items: IOrderItem[]) {
          return items.length > 0;
        },
        message: 'Order must have at least one item',
      },
    },
    totalAmount: {
      type: Number,
      required: true,
      min: [0.01, 'Total amount must be greater than 0'],
    },
    status: {
      type: String,
      enum: Object.values(OrderStatus),
      default: OrderStatus.PENDING,
      required: true,
      index: true,
    },

    // PIX Payment fields
    pixQrCode: {
      type: String,
    },
    pixQrCodeUrl: {
      type: String,
    },
    pixCopyPaste: {
      type: String,
    },
    wooviChargeId: {
      type: String,
      index: true,
      sparse: true,
    },
    wooviCorrelationId: {
      type: String,
      unique: true,
      sparse: true,
    },

    // Timestamps
    paidAt: {
      type: Date,
    },
    expiresAt: {
      type: Date,
      index: true,
    },

    // Idempotency
    idempotencyKey: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    // Customer info (denormalized for convenience)
    customerEmail: {
      type: String,
      required: true,
    },
    customerName: {
      type: String,
      required: true,
    },
    customerCpf: {
      type: String,
    },
    isGuestOrder: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: 'orders',
  }
);

// Indexes for performance
OrderSchema.index({ customer: 1, createdAt: -1 });
OrderSchema.index({ status: 1, createdAt: -1 });
OrderSchema.index({ orderNumber: 1 });
OrderSchema.index({ wooviChargeId: 1 }, { sparse: true });
OrderSchema.index({ idempotencyKey: 1 });
OrderSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 86400 }); // Auto-delete after 24h of expiration

// Generate order number before saving
OrderSchema.pre('save', function (next) {
  if (this.isNew && !this.orderNumber) {
    // Generate order number: ORD-YYYYMMDD-RANDOM (crypto-safe)
    const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const random = crypto.randomBytes(4).toString('hex').toUpperCase();
    this.orderNumber = `ORD-${date}-${random}`;
  }
  next();
});

// Validate total amount matches items
OrderSchema.pre('save', function (next) {
  const calculatedTotal = this.items.reduce((sum, item) => sum + item.subtotal, 0);
  const roundedCalculated = Math.round(calculatedTotal * 100) / 100;
  const roundedTotal = Math.round(this.totalAmount * 100) / 100;

  if (Math.abs(roundedCalculated - roundedTotal) > 0.01) {
    next(new Error('Total amount does not match sum of items'));
  } else {
    next();
  }
});

// Virtual for checking if expired
OrderSchema.virtual('isExpired').get(function () {
  return this.expiresAt ? this.expiresAt < new Date() : false;
});

// Virtual for checking if payment is pending
OrderSchema.virtual('isPending').get(function () {
  return this.status === OrderStatus.WAITING_PAYMENT || this.status === OrderStatus.PENDING;
});

// Ensure virtuals are included in JSON
OrderSchema.set('toJSON', { virtuals: true });
OrderSchema.set('toObject', { virtuals: true });

const Order = mongoose.model<IOrder>('Order', OrderSchema);

export default Order;
