import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./user/Layout/Layout";
import userRoutes from "./routes/userRoute";
import Login from "./auth/Login/Login";
import Signup from "./auth/Signup/Signup";
import ForgotPassword from "./auth/ForgotPassword/ForgotPassword";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Authentication Routes (outside Layout) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Protected Routes (inside Layout) */}
        <Route path="/" element={<Layout />}>
          {userRoutes.map((route, index) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
