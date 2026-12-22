
import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const API_URL = "https://www.omdbapi.com/";

function MovieCard({ movie, onDetails, onFavourite, isFavourite }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster"
        }
        alt={movie.Title}
      />

      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>Year: {movie.Year}</p>
        <p>Type: {movie.Type}</p>

        <button
          className="details-btn"
          onClick={() => onDetails(movie.imdbID)}
        >
          View Details
        </button>

        <button
          className="favourite-btn"
          onClick={() => onFavourite(movie)}
        >
          {isFavourite ? "❤️ Remove Favourite" : "♡ Add to Favourites"}
        </button>
      </div>
    </div>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");

  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favourites")) || [];
    } catch {
      return [];
    }
  });

  const searchMovies = async (currentPage = 1) => {
    if (!search.trim()) {
      setError("Please enter a movie name.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL, {
        params: {
          apikey: API_KEY,
          s: search.trim(),
          page: currentPage,
          type: "movie",
        },
      });

      if (response.data.Response === "True") {
        setMovies(response.data.Search);
        setTotalResults(Number(response.data.totalResults));
        setPage(currentPage);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(response.data.Error);
      }
    } catch (err) {
      setError("Unable to fetch movies.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const showMovieDetails = async (imdbID) => {
    setSelectedMovie(null);
    setDetailsError("");
    setDetailsLoading(true);

    try {
      const response = await axios.get(API_URL, {
        params: {
          apikey: API_KEY,
          i: imdbID,
          plot: "full",
        },
      });

      console.log("Movie Details Response:", response.data);

      if (response.data.Response === "True") {
        setSelectedMovie(response.data);
      } else {
        setDetailsError(response.data.Error || "Details not found.");
      }
    } catch (err) {
      console.error("Details Error:", err);
      setDetailsError("Unable to load movie details.");
    } finally {
      setDetailsLoading(false);
    }
  };

  const toggleFavourite = (movie) => {
    const exists = favourites.some(
      (item) => item.imdbID === movie.imdbID
    );

    const updated = exists
      ? favourites.filter((item) => item.imdbID !== movie.imdbID)
      : [...favourites, movie];

    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="app">
      <header>
        <h1>🎬 Movie Explorer</h1>
        <p>Discover your favourite movies</p>
      </header>

      <main>
        <div className="search-box">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") searchMovies(1);
            }}
            placeholder="Search for a movie..."
          />
          <button onClick={() => searchMovies(1)}>Search</button>
        </div>

        {loading && <p className="message">Loading movies...</p>}
        {error && <p className="error">{error}</p>}

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onDetails={showMovieDetails}
              onFavourite={toggleFavourite}
              isFavourite={favourites.some(
                (item) => item.imdbID === movie.imdbID
              )}
            />
          ))}
        </div>

        {movies.length > 0 && (
          <div className="pagination">
            <button
              disabled={page <= 1 || loading}
              onClick={() => searchMovies(page - 1)}
            >
              Previous
            </button>

            <span>Page {page} of {totalPages}</span>

            <button
              disabled={page >= totalPages || loading}
              onClick={() => searchMovies(page + 1)}
            >
              Next
            </button>
          </div>
        )}

        <section className="favourites-section">
          <h2>❤️ My Favourite Movies ({favourites.length})</h2>

          <div className="movie-grid">
            {favourites.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onDetails={showMovieDetails}
                onFavourite={toggleFavourite}
                isFavourite={true}
              />
            ))}
          </div>
        </section>
      </main>

      {(detailsLoading || selectedMovie || detailsError) && (
        <div
          className="modal-overlay"
          onClick={() => {
            setSelectedMovie(null);
            setDetailsError("");
          }}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => {
                setSelectedMovie(null);
                setDetailsError("");
              }}
            >
              ×
            </button>

            {detailsLoading && <p>Loading movie details...</p>}

            {detailsError && (
              <p className="error">{detailsError}</p>
            )}

            {selectedMovie && (
              <div className="details-content">
                <img
                  src={
                    selectedMovie.Poster &&
                    selectedMovie.Poster !== "N/A"
                      ? selectedMovie.Poster
                      : "https://placehold.co/300x450?text=No+Poster"
                  }
                  alt={selectedMovie.Title}
                />

                <div>
                  <h2>{selectedMovie.Title}</h2>
                  <p><strong>Release:</strong> {selectedMovie.Released}</p>
                  <p><strong>Year:</strong> {selectedMovie.Year}</p>
                  <p><strong>Genre:</strong> {selectedMovie.Genre}</p>
                  <p><strong>Director:</strong> {selectedMovie.Director}</p>
                  <p><strong>Actors:</strong> {selectedMovie.Actors}</p>
                  <p><strong>Runtime:</strong> {selectedMovie.Runtime}</p>
                  <p><strong>IMDb Rating:</strong> ⭐ {selectedMovie.imdbRating}</p>
                  <h3>Plot</h3>
                  <p>{selectedMovie.Plot}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <footer>
        <p>Movie Explorer | Built with React and OMDb API</p>
      </footer>
    </div>
  );
}

export default App;
