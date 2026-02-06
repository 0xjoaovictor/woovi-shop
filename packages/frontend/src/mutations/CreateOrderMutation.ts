import { graphql } from 'react-relay';

export const CreateOrderMutation = graphql`
  mutation CreateOrderMutation($items: [OrderItemInput!]!) {
    createOrder(items: $items) {
      id
      orderNumber
      totalAmount
      status
      pixQrCode
      pixQrCodeUrl
      pixCopyPaste
      expiresAt
      items {
        productName
        quantity
        price
        subtotal
      }
    }
  }
`;
