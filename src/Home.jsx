import React, { useState } from "react";
import SearchBar from "./SearchBar";
import MovieCard from "./MovieCard";

const API_KEY = "d9cda858"; // your OMDb key

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovies = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError("No results found.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="home">
     <h1>🎬 Movie Search</h1>
      <SearchBar query={query} setQuery={setQuery} onSearch={searchMovies} />

      {loading && <div className="loader"></div>}
      {error && !loading && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="movie-list">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>


   
  );
}

export default Home;