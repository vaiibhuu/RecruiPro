import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthModal from "./components/AuthModal";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import CompaniesCarousel from "./components/CompaniesCarousel";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <>
      <Routes>

        <Route
          path="/"
          element={
            <>
              <Navbar
                openLogin={() => setShowLogin(true)}
                openRegister={() => setShowRegister(true)}
              />

              <Hero openRegister={() => setShowRegister(true)} />

              {showLogin && (
                <AuthModal onClose={() => setShowLogin(false)}>
                  <Login />
                </AuthModal>
              )}

              {showRegister && (
                <AuthModal onClose={() => setShowRegister(false)}>
                  <Register />
                </AuthModal>
              )}
            </>
          }
        />

<Route
  path="/companies"
  element={
    <>
      <Navbar
        openLogin={() => setShowLogin(true)}
        openRegister={() => setShowRegister(true)}
      />
      <CompaniesCarousel />
    </>
  }
/>
 
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
}

export default App;