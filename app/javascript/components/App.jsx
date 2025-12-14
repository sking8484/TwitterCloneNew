import React from "react";
import Routes from "../routes";
import { ApolloProvider } from "@apollo/client/react";
import client from "../gql/apolloClient.js";
import { RouterProvider } from "react-router-dom";
import router from "../routes";

export default (props) => (
  <>
    <ApolloProvider client={client}>
      <RouterProvider router={router} />
    </ApolloProvider>
  </>
);
