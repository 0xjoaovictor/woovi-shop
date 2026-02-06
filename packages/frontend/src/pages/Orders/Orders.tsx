import { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLazyLoadQuery, graphql } from 'react-relay';
import { OrdersSkeleton } from '@components/Skeleton/Skeleton';
import type { OrdersQuery as OrdersQueryType } from './__generated__/OrdersQuery.graphql';
import {
  Container,
  Title,
  OrdersGrid,
  OrderCard,
  OrderHeader,
  OrderInfo,
  OrderNumber,
  OrderDate,
  OrderStatusBadge,
  OrderItems,
  ItemRow,
  ItemName,
  ItemQuantity,
  ItemPrice,
  OrderFooter,
  TotalAmount,
  ViewButton,
  EmptyState,
  EmptyIcon,
  EmptyTitle,
  EmptyText,
  ShopButton,
  PaymentInfo,
} from './Orders.styles';

const OrdersQueryDef = graphql`
  query OrdersQuery {
    myOrders(first: 50) {
      edges {
        node {
          id
          _id
          orderNumber
          status
          totalAmount
          createdAt
          expiresAt
          items {
            productName
            quantity
            price
            subtotal
          }
        }
      }
    }
  }
`;

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return 'Date unavailable';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Date unavailable';

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

const getStatusDisplay = (status: string) => {
  const statusMap: { [key: string]: string } = {
    PENDING: 'Pending Payment',
    WAITING_PAYMENT: 'Waiting Payment',
    PAID: 'Payment Confirmed',
    PROCESSING: 'Processing',
    COMPLETED: 'Completed',
    CANCELLED: 'Cancelled',
    EXPIRED: 'Expired',
  };
  return statusMap[status] || status;
};

function OrdersInner() {
  const navigate = useNavigate();
  const data = useLazyLoadQuery<OrdersQueryType>(OrdersQueryDef, {});

  const orders = (data.myOrders?.edges ?? [])
    .flatMap(edge => (edge?.node ? [edge.node] : []));

  if (orders.length === 0) {
    return (
      <Container>
        <Title>My Orders</Title>
        <EmptyState>
          <EmptyIcon>&#x1F4E6;</EmptyIcon>
          <EmptyTitle>No orders yet</EmptyTitle>
          <EmptyText>When you make your first purchase, your orders will appear here.</EmptyText>
          <ShopButton onClick={() => navigate('/products')}>
            Start Shopping
          </ShopButton>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Title>My Orders</Title>
      <OrdersGrid>
        {orders.map((order) => (
          <OrderCard key={order.id}>
            <OrderHeader>
              <OrderInfo>
                <OrderNumber>Order #{order.orderNumber}</OrderNumber>
                <OrderDate>{formatDate(order.createdAt)}</OrderDate>
                {order.status === 'PENDING' && (
                  <PaymentInfo>
                    PIX payment waiting
                    {order.expiresAt && !isNaN(new Date(order.expiresAt).getTime()) && (
                      <span> &bull; Expires: {new Date(order.expiresAt).toLocaleTimeString()}</span>
                    )}
                  </PaymentInfo>
                )}
              </OrderInfo>
              <OrderStatusBadge status={order.status}>
                {getStatusDisplay(order.status)}
              </OrderStatusBadge>
            </OrderHeader>

            <OrderItems>
              {order.items.map((item, index) => (
                <ItemRow key={index}>
                  <ItemName>{item.productName}</ItemName>
                  <ItemQuantity>x{item.quantity}</ItemQuantity>
                  <ItemPrice>R$ {item.subtotal.toFixed(2)}</ItemPrice>
                </ItemRow>
              ))}
            </OrderItems>

            <OrderFooter>
              <TotalAmount>
                Total: <span>R$ {order.totalAmount.toFixed(2)}</span>
              </TotalAmount>
              {order.status === 'PENDING' && (
                <ViewButton onClick={() => navigate('/checkout', { state: { orderId: order.id } })}>
                  Complete Payment
                </ViewButton>
              )}
            </OrderFooter>
          </OrderCard>
        ))}
      </OrdersGrid>
    </Container>
  );
}

const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem('authToken');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <Suspense fallback={<OrdersSkeleton />}>
      <OrdersInner />
    </Suspense>
  );
};

export default OrdersPage;
