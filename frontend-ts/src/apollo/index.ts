// Re-export everything from @apollo/client and @apollo/client/react
// so components can import from a single path
export { ApolloClient, InMemoryCache, gql, from, createHttpLink } from '@apollo/client';
export { ApolloProvider, useQuery, useMutation, useLazyQuery } from '@apollo/client/react';
export { setContext } from '@apollo/client/link/context';
