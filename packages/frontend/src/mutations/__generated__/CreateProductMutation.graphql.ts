/**
 * @generated SignedSource<<51e07d8ece3eac71cf97fc617fcd50b3>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type CreateProductInput = {
  category: string;
  description: string;
  imageUrl?: string | null;
  name: string;
  price: number;
  stock: number;
};
export type CreateProductMutation$variables = {
  input: CreateProductInput;
};
export type CreateProductMutation$data = {
  readonly createProduct: {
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
export type CreateProductMutation = {
  response: CreateProductMutation$data;
  variables: CreateProductMutation$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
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
        "name": "input",
        "variableName": "input"
      }
    ],
    "concreteType": "Product",
    "kind": "LinkedField",
    "name": "createProduct",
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
    "name": "CreateProductMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "CreateProductMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "a04a513dff8cd2bd94e4cd631b3e2f4d",
    "id": null,
    "metadata": {},
    "name": "CreateProductMutation",
    "operationKind": "mutation",
    "text": "mutation CreateProductMutation(\n  $input: CreateProductInput!\n) {\n  createProduct(input: $input) {\n    id\n    _id\n    name\n    description\n    price\n    stock\n    category\n    slug\n    inStock\n    createdAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "66631626cd80942efdef586fd806713b";

export default node;
