import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MovieForm from "./components/MovieForm";
import ScreenForm from "./components/ScreenForm";
import ShowtimeForm from "./components/ShowtimeForm";
import BookingForm from "./components/BookingForm";
import Analytics from "./components/Analytics";

function Home() {
  return <h2>Welcome to Ticket Management System</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<MovieForm />} />
        <Route path="/screens" element={<ScreenForm />} />
        <Route path="/showtimes" element={<ShowtimeForm />} />
        <Route path="/bookings" element={<BookingForm />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/movies" style={{ marginRight: "10px" }}>Add Movie</Link>
        <Link to="/screens" style={{ marginRight: "10px" }}>Add Screen</Link>
        <Link to="/showtimes" style={{ marginRight: "10px" }}>Add Showtime</Link>
        <Link to="/bookings" style={{ marginRight: "10px" }}>Book Seats</Link>
        <Link to="/analytics">Analytics</Link>
      </nav>
    </BrowserRouter>
  );
}

export default App;