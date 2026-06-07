import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import "./App.css"

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchMovies(movieName) {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=17c54850`);
      const data = await response.json();

      if(data.Response === "False"){
        setError(data.Error);
        setMovies([]);
        return;
      }
      setMovies(data.Search);
    }
    catch(err){
      setError("Something went wrong");
    }
    finally{
      setLoading(false);
    }
  }

  function handleSearch(movie) {
    setSearchTerm(movie);
    fetchMovies(movie);
  }
  return (
    <div className="app">
      <h1>Movie Search App</h1>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <MovieList movies={movies} />
    </div>
  );
}

export default App;