import React, { useState } from "react";
import { addShowtime } from "../api/api";

export default function ShowtimeForm() {
  const [movieId, setMovieId] = useState("");
  const [screenId, setScreenId] = useState("");
  const [startTime, setStartTime] = useState("");
  const [availableSeats, setAvailableSeats] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addShowtime({
        movie: { id: parseInt(movieId) },
        screen: { id: parseInt(screenId) },
        startTime,
        availableSeats: parseInt(availableSeats)
      });
      alert(`Showtime created for movie ID ${res.data.movie.id}`);
    } catch (err) {
      console.error(err);
      alert("Error adding showtime");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Showtime</h2>
      <input placeholder="Movie ID" value={movieId} onChange={(e) => setMovieId(e.target.value)} required />
      <input placeholder="Screen ID" value={screenId} onChange={(e) => setScreenId(e.target.value)} required />
      <input type="datetime-local" placeholder="Start Time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
      <input placeholder="Available Seats" value={availableSeats} onChange={(e) => setAvailableSeats(e.target.value)} required />
      <button type="submit">Add Showtime</button>
    </form>
  );
}
