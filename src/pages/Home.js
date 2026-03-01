import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home">
            <div className="hero">
                <h1>Welcome to MovieBook</h1>
                <p>Book your favourite movies easily and quickly!</p>
                <button className="btn-primary" onClick={() => navigate('/movies')}>
                    Browse Movies
                </button>
            </div>
            <div className="features">
                <div className="feature-card">
                    <h3>Latest Movies</h3>
                    <p>Browse the latest movies and shows</p>
                </div>
                <div className="feature-card">
                    <h3>Choose Your Seat</h3>
                    <p>Pick your favourite seat easily</p>
                </div>
                <div className="feature-card">
                    <h3>Instant Booking</h3>
                    <p>Book instantly and get confirmation</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
