import mongoose from 'mongoose';
import connectDatabase from '@config/database';
import User, { UserRole } from '@models/User/User.model';
import Product from '@models/Product/Product.model';
import logger from './logger';

const seedDatabase = async () => {
  try {
    await connectDatabase();

    logger.info('Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin Woovi',
      email: 'admin@woovi-shop.com',
      password: 'Admin123!@#',
      role: UserRole.ADMIN,
      phone: '11999999999',
      isActive: true,
    });

    logger.info(`Admin user created: ${adminUser.email}`);

    // Create customer user
    const customerUser = await User.create({
      name: 'João Silva',
      email: 'customer@example.com',
      password: 'Customer123!@#',
      role: UserRole.CUSTOMER,
      phone: '11988888888',
      cpf: '12345678901',
      isActive: true,
    });

    logger.info(`Customer user created: ${customerUser.email}`);

    // Create sample products with simplified data
    const products = [
      {
        name: 'Smartphone Premium XYZ',
        description: 'Latest flagship smartphone with amazing features and performance.',
        price: 2999.99,
        stock: 50,
        category: 'Electronics',
        createdBy: adminUser._id,
        isActive: true,
      },
      {
        name: 'Laptop Pro Max',
        description: 'High-performance laptop ideal for development and gaming.',
        price: 8999.99,
        stock: 25,
        category: 'Electronics',
        createdBy: adminUser._id,
        isActive: true,
      },
      {
        name: 'Wireless Headphones Elite',
        description: 'Premium noise-canceling headphones with studio-quality audio.',
        price: 1499.99,
        stock: 100,
        category: 'Electronics',
        createdBy: adminUser._id,
        isActive: true,
      },
    ];

    // Create products one by one with error handling
    logger.info('Starting product creation...');
    const createdProducts = [];
    for (const productData of products) {
      try {
        logger.info(`Creating product: ${productData.name}`);
        const product = new Product(productData);
        await product.save();
        createdProducts.push(product);
        logger.info(`✓ Product created: ${product.name}`);
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error(`Failed to create product ${productData.name}:`, message);
      }
    }

    logger.info(`${createdProducts.length} products created in total`);

    logger.info('✅ Database seeding completed successfully!');
    logger.info('\n=== Test Credentials ===');
    logger.info('Admin: admin@woovi-shop.com / Admin123!@#');
    logger.info('Customer: customer@example.com / Customer123!@#');
    logger.info('======================\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
