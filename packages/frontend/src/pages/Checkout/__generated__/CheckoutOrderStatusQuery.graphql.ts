/**
 * @generated SignedSource<<e48ea3ac1b0e02ed4430d0d4ffe120cf>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type OrderStatus = "CANCELLED" | "EXPIRED" | "PAID" | "PENDING" | "REFUNDED" | "WAITING_PAYMENT" | "%future added value";
export type CheckoutOrderStatusQuery$variables = {
  id: string;
};
export type CheckoutOrderStatusQuery$data = {
  readonly order: {
    readonly id: string;
    readonly status: OrderStatus;
  } | null;
};
export type CheckoutOrderStatusQuery = {
  response: CheckoutOrderStatusQuery$data;
  variables: CheckoutOrderStatusQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "id",
        "variableName": "id"
      }
    ],
    "concreteType": "Order",
    "kind": "LinkedField",
    "name": "order",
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
        "name": "status",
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
    "name": "CheckoutOrderStatusQuery",
    "selections": (v1/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "CheckoutOrderStatusQuery",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "3a93996f5604af15affd8f93bc6e56e3",
    "id": null,
    "metadata": {},
    "name": "CheckoutOrderStatusQuery",
    "operationKind": "query",
    "text": "query CheckoutOrderStatusQuery(\n  $id: ID!\n) {\n  order(id: $id) {\n    id\n    status\n  }\n}\n"
  }
};
})();

(node as any).hash = "25da6bd2586804e696cb0a238e9578b1";

export default node;
