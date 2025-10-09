import { ApolloClient, InMemoryCache, ApolloLink } from '@apollo/client';
import { ApolloProvider } from "@apollo/client/react";
import { HttpLink } from '@apollo/client/link/http';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Main from "./components/Main";
import Clients from './pages/Clients';
import Boards from './pages/Boards';
import SingleBoard from './pages/SingleBoard';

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
          <Main >
            <div className="flex flex-1 h-full">
              <div className="flex h-full w-full flex-1 flex-col gap-2 overflow-y-scroll rounded-tl-2xl border border-neutral-200 bg-white p-2 md:p-10">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/boards" element={<Boards />} />
                  <Route path="/boards/:id" element={<SingleBoard />} />
                  <Route path="/clients" element={<Clients />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
            </div>
            <ToastContainer position="bottom-right" autoClose={5000} />
          </Main>
        </Router>
      </ApolloProvider >
    </>
  );
}

export default App;
