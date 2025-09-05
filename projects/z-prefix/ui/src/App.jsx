import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./Navbar.jsx";
import AuthProvider from "./AuthContext.jsx";
import ItemDetails from "./routes/ItemDetails.jsx";
import Inventory from "./routes/Inventory.jsx";
import Login from "./routes/Login.jsx";
import Register from "./routes/Register.jsx";

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/inventory/items/:item_name" element={<ItemDetails />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
