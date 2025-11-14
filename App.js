import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import Favorites from './components/Favorites';
import SearchBar from './components/SearchBar';

function App() {
  const [searchTerm, setSearchTerm] = useState('family');
  const [favorites, setFavorites] = useState(() => {
    
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    if (!favorites.find((fav) => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFromFavorites = (imdbID) => {
    setFavorites(favorites.filter((movie) => movie.imdbID !== imdbID));
  };

  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Movies</Link>
        <Link to="/favorites">Favorites</Link>
      </nav>
      <div className="container">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SearchBar onSearch={setSearchTerm} />
                <MovieList
                  searchTerm={searchTerm}
                  addToFavorites={addToFavorites}
                  favorites={favorites}
                />
              </>
            }
          />
          <Route
            path="/movie/:imdbID"
            element={
              <MovieDetails
                addToFavorites={addToFavorites}
                favorites={favorites}
                removeFromFavorites={removeFromFavorites}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                removeFromFavorites={removeFromFavorites}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
