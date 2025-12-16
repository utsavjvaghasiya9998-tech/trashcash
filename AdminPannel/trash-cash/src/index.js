import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import Login from "./Component/Login";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "./Pages/Dashboard";
import Users from "./Pages/Users";
import Orders from "./Pages/Orders";
import TrashPrices from "./Pages/TrashPrices";
import Reviews from "./Pages/Reviews";
import UpdateTrash from "./Pages/UpdateTrash";
import DeliveryBoyList from "./Pages/DeliveryBoyList";



const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <Routes>

      {/* 🔥 Redirect "/" to "/login" */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* 🔓 Public route */}
      <Route path="/login" element={<Login />} />

      {/* 🔒 Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="/dashboard/deliveryboys" element={<DeliveryBoyList />} />
        <Route path="orders" element={<Orders />} />
        <Route path="UpdateTrash/:id" element={<UpdateTrash />} />
        <Route path="trashprices" element={<TrashPrices />} />
        <Route path="reviews" element={<Reviews />} />
      </Route>

    </Routes>
  </BrowserRouter>
);
