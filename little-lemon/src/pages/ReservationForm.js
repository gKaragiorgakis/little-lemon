import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ReservationForm.css";

export default function ReservationForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", date: "", time: "", guests: 1 });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/confirmation", { state: form });
  };

  return (
    <div className="form-container">
      <h2>Reserve a Table</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <label>Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <label>Time</label>
        <input
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          required
        />
        <label>Guests</label>
        <input
          type="number"
          min="1"
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: e.target.value })}
          required
        />
        <button type="submit">Confirm</button>
      </form>
    </div>
  );
}
