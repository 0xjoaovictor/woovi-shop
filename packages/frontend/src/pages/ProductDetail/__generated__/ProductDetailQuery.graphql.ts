/**
 * @generated SignedSource<<30bd8d39c6ead6d4dc09ed723a245306>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Query } from 'relay-runtime';
export type ProductDetailQuery$variables = {
  slug: string;
};
export type ProductDetailQuery$data = {
  readonly product: {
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
export type ProductDetailQuery = {
  response: ProductDetailQuery$data;
  variables: ProductDetailQuery$variables;
};

const node: ConcreteRequest = (function(){
var v0 = [
  {
    "defaultValue": null,
    "kind": "LocalArgument",
    "name": "slug"
  }
],
v1 = [
  {
    "alias": null,
    "args": [
      {
        "kind": "Variable",
        "name": "slug",
        "variableName": "slug"
      }
    ],
    "concreteType": "Product",
    "kind": "LinkedField",
    "name": "product",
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
    "name": "ProductDetailQuery",
    "selections": (v1/*: any*/),
    "type": "Query",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "ProductDetailQuery",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "f54d360586a721d3137d9a763a792f0d",
    "id": null,
    "metadata": {},
    "name": "ProductDetailQuery",
    "operationKind": "query",
    "text": "query ProductDetailQuery(\n  $slug: String!\n) {\n  product(slug: $slug) {\n    id\n    _id\n    name\n    description\n    price\n    stock\n    category\n    slug\n    inStock\n    createdAt\n  }\n}\n"
  }
};
})();

(node as any).hash = "5e8c2ccbe06ce9e00c1581e9ebadc569";

export default node;
