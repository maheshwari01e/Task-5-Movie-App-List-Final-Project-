import React, { useEffect, useState } from 'react';
import MovieCard from './MovieCard';

const API_KEY = '6e7e6cd7';

function MovieList({ searchTerm, addToFavorites, favorites }) {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1); 
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    if (!searchTerm) return;
    setError('');
    setMovies([]);
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}&page=${page}`)
      .then(res => res.json())
      .then(data => {
        if (data.Response === "True") {
          setMovies(data.Search);
          setTotalResults(parseInt(data.totalResults, 10) || 0); 
        } else {
          setError(data.Error);
          setTotalResults(0);
        }
      })
      .catch(() => setError('Failed to fetch movies.'));
  }, [searchTerm, page]); 

  
  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div>
      {error && <p className="error">{error}</p>}
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={!!favorites.find(fav => fav.imdbID === movie.imdbID)}
            addToFavorites={addToFavorites}
          />
        ))}
      </div>
      {}
      {totalPages > 1 && (
        <div className="pagination" style={{ marginTop: '20px', textAlign: 'center' }}>
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>Previous</button>
          <span style={{ margin: '0 10px' }}>Page {page} of {totalPages}</span>
          <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>Next</button>
        </div>
      )}
    </div>
  );
}

export default MovieList;
