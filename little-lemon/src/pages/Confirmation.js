import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Reservation Confirmed!</h2>
      <p>Thank you, {state?.name}.</p>
      <p>
        Your table for {state?.guests} on {state?.date} at {state?.time} is booked.
      </p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}