import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, graphql } from 'react-relay';
import { useRecoilState, useRecoilValue } from 'recoil';
import { fetchQuery } from 'relay-runtime';
import { cartState, cartTotalSelector, cartHelpers } from '@atoms/cartState/cartState';
import SEO from '@components/SEO/SEO';
import RelayEnvironment from '@/relay/environment';
import { CreateOrderMutation } from '@mutations/CreateOrderMutation';
import { CreateGuestOrderMutation } from '@mutations/CreateGuestOrderMutation';
import type { CreateOrderMutation as CreateOrderMutationType, CreateOrderMutation$data } from '@mutations/__generated__/CreateOrderMutation.graphql';
import type { CreateGuestOrderMutation as CreateGuestOrderMutationType, CreateGuestOrderMutation$data } from '@mutations/__generated__/CreateGuestOrderMutation.graphql';
import type { CheckoutOrderStatusQuery as CheckoutOrderStatusQueryType } from './__generated__/CheckoutOrderStatusQuery.graphql';
import {
  Container,
  Section,
  Title,
  OrderItem,
  ItemInfo,
  ItemName,
  ItemQuantity,
  ItemPrice,
  TotalSection,
  TotalRow,
  Button,
  QRSection,
  QRCode,
  PixKey,
  Instructions,
  Alert,
  EmptyCart,
  GuestForm,
  GuestFormTitle,
  FormGrid,
  FormGroup,
  Label,
  Input,
  PaymentStatusBanner,
  GuestFormNote,
  GuestFormLoginLink,
  PixCopyHint,
  QRDemoContent,
  QRDemoLabel,
  PaymentInfoCard,
  PaymentInfoTitle,
  ExpirationCard,
  ExpirationTitle,
  ExpirationText,
} from './Checkout.styles';

const CheckoutOrderStatusQuery = graphql`
  query CheckoutOrderStatusQuery($id: ID!) {
    order(id: $id) {
      id
      status
    }
  }
`;

const PAYMENT_POLL_INTERVAL_MS = 5000;

interface CheckoutOrder {
  id: string;
  orderNumber: string;
  totalAmount: number;
  status: string;
  pixQrCode?: string | null;
  pixQrCodeUrl?: string | null;
  pixCopyPaste?: string | null;
  expiresAt?: string | null;
}

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useRecoilState(cartState);
  const total = useRecoilValue(cartTotalSelector);
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<string | null>(null);
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [guestInfo, setGuestInfo] = useState({
    email: '',
    name: '',
    phone: '',
  });

  const isAuthenticated = !!localStorage.getItem('authToken');

  const [commitCreateOrder, isCreatingOrder] = useMutation<CreateOrderMutationType>(CreateOrderMutation);
  const [commitCreateGuestOrder, isCreatingGuestOrder] = useMutation<CreateGuestOrderMutationType>(CreateGuestOrderMutation);

  const isLoading = isCreatingOrder || isCreatingGuestOrder;

  // Poll order status using Relay fetchQuery
  const pollOrderStatus = useCallback(async (orderId: string) => {
    try {
      const result = await fetchQuery<CheckoutOrderStatusQueryType>(
        RelayEnvironment,
        CheckoutOrderStatusQuery,
        { id: orderId },
      ).toPromise();

      const status = result?.order?.status;

      if (status && status !== 'WAITING_PAYMENT' && status !== 'PENDING') {
        setPaymentStatus(status);
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
          pollIntervalRef.current = null;
        }
      }
    } catch {
      // Silently fail polling - user can still see the QR code
    }
  }, []);

  useEffect(() => {
    if (order && (order.status === 'WAITING_PAYMENT' || order.status === 'PENDING') && isAuthenticated) {
      pollIntervalRef.current = setInterval(() => {
        pollOrderStatus(order.id);
      }, PAYMENT_POLL_INTERVAL_MS);
    }

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [order, isAuthenticated, pollOrderStatus]);

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 11) return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setGuestInfo({ ...guestInfo, phone: formatted });
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateName = (name: string) => {
    const re = /^[a-zA-Z\u00C0-\u024F\s]{3,}$/;
    return re.test(name);
  };

  const handleCreateOrder = () => {
    if (!isAuthenticated) {
      if (!guestInfo.name || !validateName(guestInfo.name)) {
        setError('Please provide a valid full name (minimum 3 characters)');
        return;
      }

      if (!guestInfo.email || !validateEmail(guestInfo.email)) {
        setError('Please provide a valid email address');
        return;
      }
    }

    setError('');

    const items = cart.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
    }));

    const onOrderCompleted = (orderData: CheckoutOrder) => {
      setOrder(orderData);
      setCart(cartHelpers.clearCart());
      if (!isAuthenticated) {
        setGuestInfo({ email: '', name: '', phone: '' });
      }
    };

    if (isAuthenticated) {
      commitCreateOrder({
        variables: { items },
        onCompleted: (response: CreateOrderMutation$data) => {
          if (response.createOrder) {
            onOrderCompleted(response.createOrder);
          }
        },
        onError: (err) => {
          setError(err.message || 'Failed to create order. Please try again.');
        },
      });
    } else {
      commitCreateGuestOrder({
        variables: {
          items,
          guestEmail: guestInfo.email,
          guestName: guestInfo.name,
          guestPhone: guestInfo.phone || null,
        },
        onCompleted: (response: CreateGuestOrderMutation$data) => {
          if (response.createGuestOrder) {
            onOrderCompleted(response.createGuestOrder);
          }
        },
        onError: (err) => {
          setError(err.message || 'Failed to create order. Please try again.');
        },
      });
    }
  };

  const handleCopyPixKey = () => {
    const pixKey = order?.pixCopyPaste || '00020126360014br.gov.bcb.pix0114+5511999999999';
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (cart.length === 0 && !order) {
    return (
      <>
        <SEO
          title="Checkout - Empty Cart"
          description="Your shopping cart is empty. Browse our products and add items to checkout with instant PIX payments."
          noIndex={true}
        />
        <Container>
          <Section>
            <EmptyCart>
              <h2>Your cart is empty</h2>
              <p>Add some products before checkout</p>
            <Button onClick={() => navigate('/products')}>
              Browse Products
            </Button>
          </EmptyCart>
        </Section>
      </Container>
      </>
    );
  }

  return (
    <>
      <SEO
        title={order ? "Order Confirmed - Thank You!" : "Checkout - Complete Your Purchase"}
        description={order ? "Your order has been confirmed. Pay with PIX instantly using the QR code." : "Complete your purchase at Woovi Shop with instant PIX payment. Secure checkout powered by Woovi."}
        keywords="checkout, PIX payment, secure payment, Woovi checkout, instant payment"
        noIndex={true}
      />
      <Container>
        <Section>
          <Title>{order ? 'Order Confirmed!' : 'Order Summary'}</Title>

        {error && <Alert type="error">{error}</Alert>}
        {order && <Alert type="success">Order #{order.orderNumber} created successfully!</Alert>}

        {!order ? (
          <>
            {!isAuthenticated && (
              <>
                <GuestForm>
                  <GuestFormTitle>Guest Information</GuestFormTitle>
                  <FormGrid>
                    <FormGroup>
                      <Label>Full Name *</Label>
                      <Input
                        type="text"
                        placeholder="John Doe"
                        value={guestInfo.name}
                        onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                        required
                      />
                    </FormGroup>
                    <FormGroup>
                      <Label>Email Address *</Label>
                      <Input
                        type="email"
                        placeholder="john@example.com"
                        value={guestInfo.email}
                        onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                        required
                      />
                    </FormGroup>
                    <FormGroup>
                      <Label>Phone Number (Optional)</Label>
                      <Input
                        type="tel"
                        placeholder="(11) 99999-9999"
                        value={guestInfo.phone}
                        onChange={handlePhoneChange}
                        maxLength={15}
                      />
                    </FormGroup>
                  </FormGrid>
                  <GuestFormNote>
                    * Required fields. We&apos;ll send your order confirmation to this email.
                  </GuestFormNote>
                  <GuestFormLoginLink>
                    Have an account? <a href="/login">Login here</a> to track your order
                  </GuestFormLoginLink>
                </GuestForm>
              </>
            )}

            {cart.map((item) => (
              <OrderItem key={item.productId}>
                <ItemInfo>
                  <ItemName>{item.name}</ItemName>
                  <ItemQuantity>Quantity: {item.quantity}</ItemQuantity>
                </ItemInfo>
                <ItemPrice>R$ {(item.price * item.quantity).toFixed(2)}</ItemPrice>
              </OrderItem>
            ))}

            <TotalSection>
              <TotalRow>
                <span>Subtotal:</span>
                <span>R$ {total.toFixed(2)}</span>
              </TotalRow>
              <TotalRow>
                <span>Delivery:</span>
                <span>Free</span>
              </TotalRow>
              <TotalRow final>
                <span>Total:</span>
                <span>R$ {total.toFixed(2)}</span>
              </TotalRow>
            </TotalSection>

            <Button onClick={handleCreateOrder} disabled={isLoading}>
              {isLoading ? 'Creating Order...' : isAuthenticated ? 'Confirm Order with PIX' : 'Continue as Guest with PIX'}
            </Button>
            <Button secondary onClick={() => navigate('/products')}>
              Continue Shopping
            </Button>
          </>
        ) : (
          <QRSection>
            {paymentStatus === 'PAID' && (
              <PaymentStatusBanner status="PAID">
                Payment confirmed! Your order is being processed.
              </PaymentStatusBanner>
            )}
            {paymentStatus === 'EXPIRED' && (
              <PaymentStatusBanner status="EXPIRED">
                Payment expired. Please create a new order.
              </PaymentStatusBanner>
            )}
            {!paymentStatus && (
              <PaymentStatusBanner status="WAITING">
                Waiting for payment... (auto-updating)
              </PaymentStatusBanner>
            )}
            <h3>Pay with PIX</h3>
            <p>Scan the QR code or copy the PIX key below</p>

            <QRCode>
              {order.pixQrCode ? (
                <img src={order.pixQrCodeUrl || undefined} alt="PIX QR Code" />
              ) : (
                <div>
                  <QRDemoContent>&#x1F4F1;</QRDemoContent>
                  <div>QR Code Demo</div>
                  <QRDemoLabel>
                    (Real QR with Woovi API)
                  </QRDemoLabel>
                </div>
              )}
            </QRCode>

            <PixKey onClick={handleCopyPixKey}>
              {order.pixCopyPaste || '00020126360014br.gov.bcb.pix0114+5511999999999'}
              <PixCopyHint>
                {copied ? 'Copied!' : 'Click to copy'}
              </PixCopyHint>
            </PixKey>

            <Instructions>
              <h4>How to pay:</h4>
              <ol>
                <li>Open your bank app</li>
                <li>Go to PIX payment section</li>
                <li>Scan the QR code or paste the PIX key</li>
                <li>Confirm the payment of R$ {order.totalAmount.toFixed(2)}</li>
                <li>Your order will be confirmed automatically</li>
              </ol>
            </Instructions>

            <Button onClick={() => navigate('/orders')}>
              View My Orders
            </Button>
          </QRSection>
        )}
      </Section>

      <Section>
        <Title>Payment Information</Title>
        <PaymentInfoCard>
          <PaymentInfoTitle>Secure Payment with PIX</PaymentInfoTitle>
          <ul style={{ color: '#666', paddingLeft: '1.5rem' }}>
            <li>Instant payment confirmation</li>
            <li>No additional fees</li>
            <li>Bank-level security</li>
            <li>Powered by Woovi</li>
          </ul>
        </PaymentInfoCard>

        {order && (
          <ExpirationCard>
            <ExpirationTitle>Payment Expires</ExpirationTitle>
            <ExpirationText>
              Complete payment within 30 minutes
            </ExpirationText>
          </ExpirationCard>
        )}
      </Section>
    </Container>
    </>
  );
};

export default CheckoutPage;
