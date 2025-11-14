import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_KEY = '6e7e6cd7';

function MovieDetails({ addToFavorites, favorites, removeFromFavorites }) {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState('');
  const [shareMsg, setShareMsg] = useState('');

  useEffect(() => {
    setError('');
    setMovie(null);
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`)
      .then(res => res.json())
      .then(data => {
        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error);
        }
      })
      .catch(() => setError('Failed to fetch movie details.'));
  }, [imdbID]);

  if (error) return <p className="error">{error}</p>;
  if (!movie) return <p>Loading...</p>;

  const isFavorite = favorites.find(fav => fav.imdbID === imdbID);

  
  const handleShare = () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: movie.Title,
        text: `Check out this movie: ${movie.Title}`,
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      setShareMsg('Link copied to clipboard!');
      setTimeout(() => setShareMsg(''), 2000);
    }
  };

  return (
    <div className="movie-details">
      {}
      <div style={{ marginBottom: '16px' }}>
        <button onClick={() => navigate(-1)}>&larr; Back</button>
        <button onClick={handleShare} style={{ marginLeft: '10px' }}>
          Share
        </button>
        {shareMsg && <span style={{ marginLeft: '12px', color: '#e50914' }}>{shareMsg}</span>}
      </div>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
        alt={movie.Title}
      />
      <div className="details-info">
        <h2>{movie.Title} ({movie.Year})</h2>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Director:</strong> {movie.Director}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p><strong>Plot:</strong> {movie.Plot}</p>
        <p><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
        {!isFavorite ? (
          <button onClick={() => addToFavorites(movie)}>Add to Favorites</button>
        ) : (
          <button onClick={() => removeFromFavorites(movie.imdbID)}>Remove from Favorites</button>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
