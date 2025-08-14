import React, { useEffect, useState } from "react";
import { getPopularShowtimes, getPeakBookingHours } from "../api/api";

export default function Analytics() {
  const [popular, setPopular] = useState([]);
  const [peakHours, setPeakHours] = useState([]);

  useEffect(() => {
    getPopularShowtimes().then(res => setPopular(res.data)).catch(console.error);
    getPeakBookingHours().then(res => setPeakHours(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h2>Popular Showtimes</h2>
      <ul>{popular.map(([showtimeId, count]) => <li key={showtimeId}>Showtime {showtimeId}: {count} bookings</li>)}</ul>
      <h2>Peak Booking Hours</h2>
      <ul>{peakHours.map(([hour, count]) => <li key={hour}>{hour}:00 - {count} bookings</li>)}</ul>
    </div>
  );
}
