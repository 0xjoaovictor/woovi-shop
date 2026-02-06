/**
 * @generated SignedSource<<efd7bf8f5935ac5eef808677bcbafbdb>>
 * @lightSyntaxTransform
 * @nogrep
 */

/* tslint:disable */
/* eslint-disable */
// @ts-nocheck

import { ConcreteRequest, Mutation } from 'relay-runtime';
export type DeleteProductMutation$variables = {
  id: string;
};
export type DeleteProductMutation$data = {
  readonly deleteProduct: boolean | null;
};
export type DeleteProductMutation = {
  response: DeleteProductMutation$data;
  variables: DeleteProductMutation$variables;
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
    "kind": "ScalarField",
    "name": "deleteProduct",
    "storageKey": null
  }
];
return {
  "fragment": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Fragment",
    "metadata": null,
    "name": "DeleteProductMutation",
    "selections": (v1/*: any*/),
    "type": "Mutation",
    "abstractKey": null
  },
  "kind": "Request",
  "operation": {
    "argumentDefinitions": (v0/*: any*/),
    "kind": "Operation",
    "name": "DeleteProductMutation",
    "selections": (v1/*: any*/)
  },
  "params": {
    "cacheID": "b03eabfa927ce0ed05c01a189e65340f",
    "id": null,
    "metadata": {},
    "name": "DeleteProductMutation",
    "operationKind": "mutation",
    "text": "mutation DeleteProductMutation(\n  $id: ID!\n) {\n  deleteProduct(id: $id)\n}\n"
  }
};
})();

(node as any).hash = "a653c761f47455a476548f346aed2ea0";

export default node;
