import Header from "./components/Header";
import { ApolloClient, InMemoryCache, ApolloLink } from '@apollo/client';
import { ApolloProvider } from "@apollo/client/react";
import { HttpLink } from '@apollo/client/link/http';
import Clients from "./components/Clients";

const httpLink = new HttpLink({ uri: "http://localhost:5000/graphql" });

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: ApolloLink.from([httpLink]),
});

function App() {
  return (
    <>
      <ApolloProvider client={client} >
        <Header />
        <div className="container">
          <Clients />
        </div>
      </ApolloProvider>
    </>
  );
}

export default App;
