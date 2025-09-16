import { ApolloClient, InMemoryCache, HttpLink, from, ApolloLink, concat } from "@apollo/client"
import { onError } from "@apollo/client/link/error"
import { configuration } from "./server.configuration"
import fetch from "cross-fetch"
import { getStorage, removeStorage, setStorage } from "../components/shared/common.functionality"
import { useAuth } from "../components/shared/authProvider.jsx"

const retryLimit = 5; // Set your desired retry limit here
const retryOperation = {}


const errorLink = onError(({ graphqlError, networkError,operation, forward }) => {

  if(operation.operationName in retryOperation) {
    retryOperation[operation.operationName] += 1
  } else {
    retryOperation[operation.operationName] = 0
  }


  if (networkError && networkError?.statusCode === 499) {
    window.location.href = '/auth'
  }
  if (graphqlError) {
    graphqlError.map(({ message, location, path }) => {
      alert(`Graphql error $(message)`)
      console.log(message);
    })
  }

  if (retryOperation[operation.operationName] <= retryLimit) {
    return forward(operation)
  }
})
const link = from([
  errorLink,
  new HttpLink({ uri: configuration.url, fetch: fetch })
])

const authMiddleware = new ApolloLink((operation, forward) => {
  const uToken = getStorage('utoken');
  const temptoken = getStorage('temptoken');
  let headers = {
    "client-id": configuration.clientId
  }
  if (uToken) headers['utoken'] = uToken
  if (temptoken) headers['temptoken'] = temptoken

  operation.setContext({
    headers: headers
  })
  return forward(operation).map(response => {
    const headers = operation.getContext().response.headers;
    const uToken = headers.get("utoken");
    const temptoken = headers.get("temptoken");
    if (typeof sessionStorage !== "undefined") {
      if (temptoken) {
        setStorage('temptoken', temptoken);
      }
      if (uToken) {
        setStorage('utoken', uToken);
        removeStorage('temptoken');
      } else {
        // const { logout } = useAuth();
        removeStorage('utoken');
        // logout();
      }
    }
    return response;
  });
});

export const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: concat(authMiddleware, link)
})
