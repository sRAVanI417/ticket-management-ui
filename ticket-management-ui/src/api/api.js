import axios from 'axios';

const API_BASE = "https://ticket-management-service.onrender.com";

export const addMovie = (movie) => axios.post(`${API_BASE}/movies`, movie);

export const addScreen = (screen) => axios.post(`${API_BASE}/screens`, screen);
export const deleteScreen = (screenId) => axios.delete(`${API_BASE}/screens/${screenId}`);

export const addShowtime = (showtime) => axios.post(`${API_BASE}/showtimes`, showtime);
export const getShowtimeAvailability = (id) =>
  axios.get(`${API_BASE}/showtimes/${id}/availability`);

export const bookSeats = (booking) => axios.post(`${API_BASE}/bookings`, booking);
export const cancelBooking = (id) => axios.delete(`${API_BASE}/bookings/${id}`);
export const getAllBookings = () => axios.get(`${API_BASE}/bookings`);
export const getUserBookings = (username) =>
  axios.get(`${API_BASE}/bookings/users/${username}`);
export const getPopularShowtimes = (limit = 5) =>
  axios.get(`${API_BASE}/bookings/analytics/popular-showtimes`, { params: { limit } });
export const getPeakBookingHours = () =>
  axios.get(`${API_BASE}/bookings/analytics/peak-hours`);