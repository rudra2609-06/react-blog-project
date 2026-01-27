import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AddBlog from "./pages/AddBlog";
import Modal from "./components/Modal";
import Login from "./components/Login";
import UserAuth from "./hoc/UserAuth";
import Signup from "./components/SignUp";
import PublicRoutes from "./hoc/PublicRoutes";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <UserAuth>
            <Home />
          </UserAuth>
        }
      />
      <Route
        path="/addBlog"
        element={
          <UserAuth>
            <AddBlog />
          </UserAuth>
        }
      />
      <Route
        path="/modal"
        element={
          <UserAuth>
            <Modal />
          </UserAuth>
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoutes>
            <Login />
          </PublicRoutes>
        }
      />
      <Route
        path="/signup"
        element={
          <PublicRoutes>
            <Signup />
          </PublicRoutes>
        }
      />
    </Routes>
  );
}

export default App;
