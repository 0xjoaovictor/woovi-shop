import DataLoader from 'dataloader';
import User, { IUser } from '@models/User/User.model';
import Product, { IProduct } from '@models/Product/Product.model';
import Order, { IOrder } from '@models/Order/Order.model';

/**
 * DataLoader factory for batching and caching database queries.
 * Prevents N+1 query problems in GraphQL resolvers.
 *
 * A new set of loaders should be created per-request to prevent
 * data leaking between different users/sessions.
 */

// Generic batch function for loading documents by ID
const batchLoadByIds = <T extends { _id: string }>(
  Model: { find: (query: Record<string, unknown>) => { lean: () => Promise<T[]> } },
) => {
  return async (ids: readonly string[]): Promise<(T | Error)[]> => {
    const documents = await Model.find({ _id: { $in: ids } }).lean() as T[];
    const documentMap = new Map(documents.map((doc) => [doc._id.toString(), doc]));

    return ids.map(
      (id) => documentMap.get(id.toString()) || new Error(`Document not found: ${id}`),
    );
  };
};

export interface DataLoaders {
  userLoader: DataLoader<string, IUser>;
  productLoader: DataLoader<string, IProduct>;
  orderLoader: DataLoader<string, IOrder>;
}

/**
 * Creates a fresh set of DataLoaders for each request.
 * This ensures data isolation between requests and prevents
 * stale data from being served to the wrong users.
 */
export const createLoaders = (): DataLoaders => ({
  userLoader: new DataLoader<string, IUser>(
    batchLoadByIds<IUser>(User as any),
    { maxBatchSize: 100 },
  ),
  productLoader: new DataLoader<string, IProduct>(
    batchLoadByIds<IProduct>(Product as any),
    { maxBatchSize: 100 },
  ),
  orderLoader: new DataLoader<string, IOrder>(
    batchLoadByIds<IOrder>(Order as any),
    { maxBatchSize: 100 },
  ),
});
