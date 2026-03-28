import { Routes, Route, Navigate } from "react-router-dom";
import React, { Suspense, lazy, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = lazy(() => import("../pages/Login"));
const TaskBoard = lazy(() => import("../pages/TaskBoard"));
const AddTask = lazy(() => import("../pages/AddTask"));
const NotFound = lazy(() => import("../pages/NotFound"));

function AppRoutes() {
  const { isLoggedIn, loading } = useContext(AuthContext);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <Suspense fallback={<h2>Loading Page...</h2>}>
      <Routes>
        <Route 
          path="/" 
          element={isLoggedIn ? <Navigate to="/tasks" replace /> : <Login />} 
        />
        <Route 
          path="/tasks" 
          element={isLoggedIn ? <TaskBoard /> : <Navigate to="/" replace />} 
        />
        <Route 
          path="/add-task" 
          element={isLoggedIn ? <AddTask /> : <Navigate to="/" replace />} 
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;