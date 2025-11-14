import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie, addToFavorites, isFavorite }) {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
          alt={movie.Title}
        />
      </Link>
      <div className="movie-info">
        {}
        <Link to={`/movie/${movie.imdbID}`} className="movie-title-link">
          <h3>{movie.Title}</h3>
        </Link>
        <p>{movie.Year}</p>
      </div>
      <button
        className="fav-btn"
        onClick={() => addToFavorites(movie)}
        disabled={isFavorite}
      >
        {isFavorite ? "In Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default MovieCard;
