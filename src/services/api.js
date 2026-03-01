import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: BASE_URL,
});

// Automatically attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/users/register', data);

// Movies
export const getMovies = () => api.get('/movies');
export const getMovieById = (id) => api.get(`/movies/${id}`);

// Shows
export const getShowsByMovie = (movieId) => api.get(`/shows/movie/${movieId}`);

// Seats
export const getAvailableSeats = (showId) => api.get(`/seats/available/show/${showId}`);

// Bookings
export const createBooking = (userId, showId, seatIds) =>
    api.post(`/bookings?userId=${userId}&showId=${showId}`, seatIds);
export const getUserBookings = (userId) => api.get(`/bookings/user/${userId}`);
export const cancelBooking = (bookingId) => api.put(`/bookings/${bookingId}/cancel`);