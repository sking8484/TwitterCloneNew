import {
  ApolloClient,
  InMemoryCache,
  ApolloLink,
  HttpLink,
} from "@apollo/client";

// Create HTTP link to your GraphQL server
const httpLink = new HttpLink({
  uri: "http://localhost:3000/graphql",
});

// Add authentication header using ApolloLink (NEW WAY)
const authMiddleware = new ApolloLink((operation, forward) => {
  const token = localStorage.getItem("authToken");

  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : "",
    },
  });

  return forward(operation);
});

// Create Apollo Client
const client = new ApolloClient({
  link: authMiddleware.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
