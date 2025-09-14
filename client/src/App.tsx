// src/App.tsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import Board from "./components/Board"; // your Kanban board
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

// PrivateRoute wrapper to protect dashboard
const PrivateRoute = ({ children }: { children: React.JSX.Element }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected route */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <>
              <Board projectId={1} /> {/* later make projectId dynamic */}
            </>
          </PrivateRoute>
        }
      />

      {/* Redirect root → login */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}
