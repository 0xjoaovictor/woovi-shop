/**
 * @generated SignedSource<<26fbf8e1c876f4a18166c0f81526b5be>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type OrderStatus = "CANCELLED" | "EXPIRED" | "PAID" | "PENDING" | "REFUNDED" | "WAITING_PAYMENT" | "%future added value";
export type OrderItemInput = {
  productId: string;
  quantity: number;
};
export type CreateGuestOrderMutation$variables = {
  guestEmail: string;
  guestName: string;
  guestPhone?: string | null;
  items: ReadonlyArray<OrderItemInput>;
};
export type CreateGuestOrderMutation$data = {
  readonly createGuestOrder: {
    readonly expiresAt: string | null;
    readonly id: string;
    readonly items: ReadonlyArray<{
      readonly price: number;
      readonly productName: string;
      readonly quantity: number;
      readonly subtotal: number;
    }>;
    readonly orderNumber: string;
    readonly pixCopyPaste: string | null;
    readonly pixQrCode: string | null;
    readonly pixQrCodeUrl: string | null;
    readonly status: OrderStatus;
    readonly totalAmount: number;
  } | null;
};
export type CreateGuestOrderMutation = {
  response: CreateGuestOrderMutation$data;
  variables: CreateGuestOrderMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "guestEmail"
},
v1 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "guestName"
},
v2 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "guestPhone"
},
v3 = {
  "defaultValue": null,
  "kind": "LocalArgument",
  "name": "items"
},
v4 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "guestEmail",
        "variableName": "guestEmail"
      },
      {
        "kind": "Variable",
        "name": "guestName",
        "variableName": "guestName"
      },
      {
        "kind": "Variable",
        "name": "guestPhone",
        "variableName": "guestPhone"
      },
      {
        "kind": "Variable",
        "name": "items",
        "variableName": "items"
      }
    ],
    "concreteType": "Order",
    "kind": "LinkedField",
    "name": "createGuestOrder",
    "plural": false,
    "selections": [
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "orderNumber",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "totalAmount",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "status",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "pixQrCode",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "pixQrCodeUrl",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "pixCopyPaste",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "expiresAt",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "concreteType": "OrderItem",
        "kind": "LinkedField",
        "name": "items",
        "plural": true,
        "selections": [
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "productName",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "quantity",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "price",
            "storageKey": null
          },
          {
            "alias": null,
            "args": null,
            "kind": "ScalarField",
            "name": "subtotal",
            "storageKey": null
          }
        ],
        "storageKey": null
      }
    ],
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": [
      (v0/*: any*/),
      (v1/*: any*/),
      (v2/*: any*/),
      (v3/*: any*/)
    ],
    "kind": "Fragment",
    "metadata": null,
    "name": "CreateGuestOrderMutation",
    "selections": (v4/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": [
      (v3/*: any*/),
      (v0/*: any*/),
      (v1/*: any*/),
      (v2/*: any*/)
    ],
    "kind": "Operation",
    "name": "CreateGuestOrderMutation",
    "selections": (v4/*: any*/)
  },
  "params": {
    "cacheID": "83579f3cfd20b3cd4f72f2060655d170",
    "id": null,
    "metadata": {},
    "name": "CreateGuestOrderMutation",
    "operationKind": "mutation",
    "text": "mutation CreateGuestOrderMutation(\n  $items: [OrderItemInput!]!\n  $guestEmail: String!\n  $guestName: String!\n  $guestPhone: String\n) {\n  createGuestOrder(items: $items, guestEmail: $guestEmail, guestName: $guestName, guestPhone: $guestPhone) {\n    id\n    orderNumber\n    totalAmount\n    status\n    pixQrCode\n    pixQrCodeUrl\n    pixCopyPaste\n    expiresAt\n    items {\n      productName\n      quantity\n      price\n      subtotal\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "c66f0f23d94e8a6c5a8057554f5e9140";

export default node;
