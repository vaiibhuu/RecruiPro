import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthModal from "./components/AuthModal";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <>
      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Navbar
                openLogin={() => setShowLogin(true)}
                openRegister={() => setShowRegister(true)}
              />

              <Hero openRegister={() => setShowRegister(true)} />

              {/* LOGIN MODAL */}
              {showLogin && (
                <AuthModal onClose={() => setShowLogin(false)}>
                  <Login
                    switchToRegister={() => {
                      setShowLogin(false);
                      setShowRegister(true);
                    }}
                  />
                </AuthModal>
              )}

              {/* REGISTER MODAL */}
              {showRegister && (
                <AuthModal onClose={() => setShowRegister(false)}>
                  <Register
                    switchToLogin={() => {
                      setShowRegister(false);
                      setShowLogin(true);
                    }}
                  />
                </AuthModal>
              )}
            </>
          }
        />

        {/* DASHBOARD PAGE */}
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>} />

      </Routes>

      
      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
}

export default App;