import React, { useState, useEffect } from 'react';
import { getUserBookings, cancelBooking } from '../services/api';

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        getUserBookings(userId).then(res => setBookings(res.data));
    }, [userId]);

    const handleCancel = async (bookingId) => {
        try {
            await cancelBooking(bookingId);
            setBookings(prev => prev.map(b =>
                b.id === bookingId ? { ...b, status: 'CANCELLED' } : b
            ));
        } catch (err) {
            alert(err.response?.data?.error || 'Cancel failed!');
        }
    };

    return (
        <div className="my-bookings">
            <h2>My Bookings</h2>
            {bookings.length === 0 && <p>No bookings found!</p>}
            {bookings.map(booking => (
                <div key={booking.id} className={'booking-card ' + booking.status.toLowerCase()}>
                    <div className="booking-header">
                        <h3>{booking.show.movie.title}</h3>
                        <span className={'status ' + booking.status.toLowerCase()}>{booking.status}</span>
                    </div>
                    <p>{booking.show.screen.theatre.name}</p>
                    <p>{new Date(booking.show.showTime).toLocaleString()}</p>
                    <p>Seats: {booking.seats.map(s => s.seatNumber).join(', ')}</p>
                    <p>Total: Rs.{booking.totalAmount}</p>
                    {booking.status === 'CONFIRMED' && (
                        <button className="btn-cancel" onClick={() => handleCancel(booking.id)}>Cancel Booking</button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default MyBookings;
