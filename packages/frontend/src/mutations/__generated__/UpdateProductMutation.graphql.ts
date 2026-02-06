/**
 * @generated SignedSource<<4065a52a5356ece317d3ddd2ad916adf>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type UpdateProductInput = {
  category?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  isActive?: boolean | null;
  name?: string | null;
  price?: number | null;
  stock?: number | null;
};
export type UpdateProductMutation$variables = {
  id: string;
  input: UpdateProductInput;
};
export type UpdateProductMutation$data = {
  readonly updateProduct: {
    readonly _id: string;
    readonly category: string;
    readonly createdAt: string;
    readonly description: string;
    readonly id: string;
    readonly inStock: boolean;
    readonly name: string;
    readonly price: number;
    readonly slug: string;
    readonly stock: number;
  } | null;
};
export type UpdateProductMutation = {
  response: UpdateProductMutation$data;
  variables: UpdateProductMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "id"
  },
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "input"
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
      },
      {
        "kind": "Variable",
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "Product",
    "kind": "LinkedField",
    "name": "updateProduct",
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
        "name": "_id",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "name",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "description",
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
        "name": "stock",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "category",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "slug",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "inStock",
        "storageKey": null
      },
      {
        "alias": null,
        "args": null,
        "kind": "ScalarField",
        "name": "createdAt",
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
    "name": "UpdateProductMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "UpdateProductMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "3a45a07da44c5306a6673910e761698f",
    "id": null,
    "metadata": {},
    "name": "UpdateProductMutation",
    "operationKind": "mutation",
    "text": "mutation UpdateProductMutation(\n  $id: ID!\n  $input: UpdateProductInput!\n) {\n  updateProduct(id: $id, input: $input) {\n    id\n    _id\n    name\n    description\n    price\n    stock\n    category\n    slug\n    inStock\n    createdAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "c26c5a3d60b2824cfecb0542bc37ac50";

export default node;
