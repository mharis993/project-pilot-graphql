import { ApolloClient, InMemoryCache, ApolloLink } from '@apollo/client';
import { ApolloProvider } from "@apollo/client/react";
import { HttpLink } from '@apollo/client/link/http';
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Main from "./components/Main";
import Clients from './pages/Clients';
import Profile from './pages/Profile';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Board from './pages/Board';
import UserTasks from './pages/UserTasks';
import Backlog from './pages/Backlog';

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

// const httpLink = new HttpLink({ uri: "http://localhost:5000/graphql" });
const httpLink = new HttpLink({ uri: "https://project-pilot-n9kf.onrender.com/graphql" });

const client = new ApolloClient({
  cache: cache,
  link: ApolloLink.from([httpLink]),
});

function App() {
  const ProtectedRoute = ({ children }) => {
    const currentUser = localStorage.getItem('user');
    // If user is not authenticated
    if (!currentUser) {
      toast.error('Please log in to access this page!');
      return <Navigate to="/" />;
    }
    // If user is authenticated
    return children;
  }

  return (
    <>
      <ApolloProvider client={client} >
        <Router>
          <Main >
            <div className="flex flex-1 h-full overflow-x-scroll">
              <div className="flex h-full w-full flex-1 flex-col gap-2 overflow-y-scroll rounded-tl-2xl border border-neutral-200 bg-white p-2 md:p-10">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/backlog" element={
                    <ProtectedRoute>
                      <Backlog />
                    </ProtectedRoute>
                  } />
                  <Route path="/projects" element={
                    <ProtectedRoute>
                      <Projects />
                    </ProtectedRoute>
                  } />
                  <Route path="/projects/:id" element={
                    <ProtectedRoute>
                      <ProjectDetail />
                    </ProtectedRoute>
                  } />
                  <Route path="/boards/:id" element={
                    <ProtectedRoute>
                      <Board />
                    </ProtectedRoute>
                  } />
                  <Route path="/usertasks" element={
                    <ProtectedRoute>
                      <UserTasks />
                    </ProtectedRoute>
                  } />
                  <Route path="/clients" element={
                    <ProtectedRoute>
                      <Clients />
                    </ProtectedRoute>
                  } />
                  <Route path="/profile" element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  } />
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
