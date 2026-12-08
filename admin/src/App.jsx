import React, { useContext } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home";
import Add from "./pages/Add";
import Lists from "./pages/Lists";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import { adminDataContext } from "./context/AdminContext";

function App() {
  const { adminData } = useContext(adminDataContext) || {};

  return (
    <>
      <ToastContainer />
      <Routes>
        {/* Redirect logged-in admins away from /login */}
        <Route
          path="/login"
          element={!adminData ? <Login /> : <Navigate to="/" replace />}
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={adminData ? <Home /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/add"
          element={adminData ? <Add /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/lists"
          element={adminData ? <Lists /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/orders"
          element={adminData ? <Orders /> : <Navigate to="/login" replace />}
        />

        {/* Catch-all fallback */}
        <Route
          path="*"
          element={<Navigate to={adminData ? "/" : "/login"} replace />}
        />
      </Routes>
    </>
  );
}

export default App;
