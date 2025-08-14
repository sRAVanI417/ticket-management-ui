import React, { useState } from "react";
import { bookSeats } from "../api/api";

export default function BookingForm() {
  const [showtimeId, setShowtimeId] = useState("");
  const [username, setUsername] = useState("");
  const [seatCount, setSeatCount] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await bookSeats({ showtimeId: parseInt(showtimeId), userName: username, seatCount: parseInt(seatCount) });
      alert(res.data);
    } catch (err) {
      console.error(err);
      alert("Error booking seats");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Book Seats</h2>
      <input placeholder="Showtime ID" value={showtimeId} onChange={(e) => setShowtimeId(e.target.value)} required />
      <input placeholder="User Name" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <input placeholder="Seat Count" value={seatCount} onChange={(e) => setSeatCount(e.target.value)} required />
      <button type="submit">Book</button>
    </form>
  );
}
