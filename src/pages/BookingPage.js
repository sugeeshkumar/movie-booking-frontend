import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAvailableSeats, createBooking } from '../services/api';

function BookingPage() {
    const { showId } = useParams();
    const navigate = useNavigate();
    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        getAvailableSeats(showId).then(res => setSeats(res.data));
    }, [showId]);

    const toggleSeat = (seat) => {
        setSelectedSeats(prev =>
            prev.find(s => s.id === seat.id)
                ? prev.filter(s => s.id !== seat.id)
                : [...prev, seat]
        );
    };

    const handleBooking = async () => {
        const userId = localStorage.getItem('userId');
        const seatIds = selectedSeats.map(s => s.id);
        try {
            await createBooking(userId, showId, seatIds);
            setMessage('Booking Confirmed!');
            setTimeout(() => navigate('/my-bookings'), 2000);
        } catch (err) {
            setMessage(err.response?.data?.error || 'Booking failed!');
        }
    };

    return (
        <div className="booking-page">
            <h2>Select Your Seats</h2>
            {message && <div className="message">{message}</div>}
            <div className="screen-display">SCREEN</div>
            <div className="seats-grid">
                {seats.map(seat => (
                    <div key={seat.id} className={'seat ' + (selectedSeats.find(s => s.id === seat.id) ? 'selected' : '') + ' ' + seat.seatType.toLowerCase()} onClick={() => toggleSeat(seat)}>
                        {seat.seatNumber}
                    </div>
                ))}
            </div>
            <div className="seat-legend">
                <span className="legend-item regular">Regular</span>
                <span className="legend-item premium">Premium</span>
                <span className="legend-item vip">VIP</span>
                <span className="legend-item selected">Selected</span>
            </div>
            {selectedSeats.length > 0 && (
                <div className="booking-summary">
                    <h3>Selected: {selectedSeats.map(s => s.seatNumber).join(', ')}</h3>
                    <h3>Total: Rs.{selectedSeats.length * 250}</h3>
                    <button className="btn-primary" onClick={handleBooking}>Confirm Booking</button>
                </div>
            )}
        </div>
    );
}

export default BookingPage;
