import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('name');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">MovieBook</Link>
            </div>
            <div className="navbar-links">
                <Link to="/movies">Movies</Link>
                {token ? (
                    <span>
                        <Link to="/my-bookings">My Bookings</Link>
                        <span className="navbar-user"> {name} </span>
                        <button onClick={handleLogout} className="btn-logout">Logout</button>
                    </span>
                ) : (
                    <span>
                        <Link to="/login"> Login </Link>
                        <Link to="/register"> Register </Link>
                    </span>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
