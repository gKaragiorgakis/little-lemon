import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
import ReservationForm from "./pages/ReservationForm";
import Confirmation from "./pages/Confirmation";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/reserve" element={<ReservationForm />} />
      <Route path="/confirmation" element={<Confirmation />} />
    </Routes>
  </BrowserRouter>
);
