import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMovies, getShowsByMovie } from '../services/api';

function Movies() {
    const [movies, setMovies] = useState([]);
    const [shows, setShows] = useState({});
    const [selectedMovie, setSelectedMovie] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        getMovies().then(res => setMovies(res.data));
    }, []);

    const handleMovieClick = async (movie) => {
        setSelectedMovie(movie);
        const res = await getShowsByMovie(movie.id);
        setShows(prev => ({ ...prev, [movie.id]: res.data }));
    };

    const handleBookShow = (showId) => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
        } else {
            navigate('/booking/' + showId);
        }
    };

    return (
        <div className="movies-page">
            <h2>Now Showing</h2>
            <div className="movies-grid">
                {movies.map(movie => (
                    <div key={movie.id} className="movie-card" onClick={() => handleMovieClick(movie)}>
                        <div className="movie-icon">Movie</div>
                        <h3>{movie.title}</h3>
                        <p>{movie.genre} - {movie.language}</p>
                        <p>{movie.duration} mins</p>
                        <p>Rating: {movie.rating}</p>
                        {selectedMovie && selectedMovie.id === movie.id && (
                            <div className="shows-list">
                                <h4>Available Shows:</h4>
                                {shows[movie.id] && shows[movie.id].length === 0 && <p>No shows available</p>}
                                {shows[movie.id] && shows[movie.id].map(show => (
                                    <div key={show.id} className="show-item">
                                        <span>{new Date(show.showTime).toLocaleString()}</span>
                                        <span>Rs.{show.price}</span>
                                        <button className="btn-primary" onClick={(e) => { e.stopPropagation(); handleBookShow(show.id); }}>Book Now</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Movies;
