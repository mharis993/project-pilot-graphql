import Header from "./components/Header";
import { ApolloClient, InMemoryCache, ApolloLink } from '@apollo/client';
import { ApolloProvider } from "@apollo/client/react";
import { HttpLink } from '@apollo/client/link/http';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Project from "./pages/Project";
import Client from "./pages/Client";

const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        clients: {
          merge(existing, incoming) {
            return incoming;
          }
        },
        projects: {
          merge(existing, incoming) {
            return incoming;
          }
        }
      }
    }
  }
});

const httpLink = new HttpLink({ uri: "http://localhost:5000/graphql" });

const client = new ApolloClient({
  cache: cache,
  link: ApolloLink.from([httpLink]),
});

function App() {
  return (
    <>
      <ApolloProvider client={client} >
        <Router>
          <Header />
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:id" element={<Project />} />
              <Route path="/clients/:id" element={<Client />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Router>
      </ApolloProvider>
    </>
  );
}

export default App;
