/**
 * @generated SignedSource<<f07c3777a3c82e5569517345eda3694c>>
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
export type CreateOrderMutation$variables = {
  items: ReadonlyArray<OrderItemInput>;
};
export type CreateOrderMutation$data = {
  readonly createOrder: {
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
export type CreateOrderMutation = {
  response: CreateOrderMutation$data;
  variables: CreateOrderMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "items"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "items",
        "variableName": "items"
      }
    ],
    "concreteType": "Order",
    "kind": "LinkedField",
    "name": "createOrder",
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
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "CreateOrderMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "CreateOrderMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "f380b622983c890f212425225fb9512e",
    "id": null,
    "metadata": {},
    "name": "CreateOrderMutation",
    "operationKind": "mutation",
    "text": "mutation CreateOrderMutation(\n  $items: [OrderItemInput!]!\n) {\n  createOrder(items: $items) {\n    id\n    orderNumber\n    totalAmount\n    status\n    pixQrCode\n    pixQrCodeUrl\n    pixCopyPaste\n    expiresAt\n    items {\n      productName\n      quantity\n      price\n      subtotal\n    }\n  }\n}\n"
  }
};
})();

(node as any).hash = "548964b3f05f00e5971d34d1cd1abe70";

export default node;
