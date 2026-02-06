import { graphql } from 'react-relay';

export const CreateGuestOrderMutation = graphql`
  mutation CreateGuestOrderMutation(
    $items: [OrderItemInput!]!
    $guestEmail: String!
    $guestName: String!
    $guestPhone: String
  ) {
    createGuestOrder(
      items: $items
      guestEmail: $guestEmail
      guestName: $guestName
      guestPhone: $guestPhone
    ) {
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
