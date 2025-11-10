import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { movieAPI } from "../services/api";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const genres = [
    "All",
    "Action",
    "Comedy",
    "Drama",
    "Horror",
    "Sci-Fi",
    "Romance",
    "Thriller",
    "Other",
  ];

  // Fetch movies when component loads
  useEffect(() => {
    fetchMovies();
  }, []);

  //filter movies
  useEffect(() => {
    filterMovies();
  }, [searchTerm, selectedGenre, movies]);

  const fetchMovies = async () => {
    try {
      const response = await movieAPI.getAllMovies();
      setMovies(response.data);
      setFilteredMovies(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setError("Failed to load movies");
      setLoading(false);
    }
  };

  const filterMovies = () => {
    let filtered = movies;

    //filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (movie) =>
          movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          movie.director.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    //filter by genre
    if (selectedGenre !== "All") {
      filtered = filtered.filter((movie) => movie.genre === selectedGenre);
    }
    setFilteredMovies(filtered);
  };

  if (loading) {
    return (
      <div className="text-center text-white text-xl mt-20">
        Loading movies...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 text-xl mt-20">{error}</div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Popular Movies</h1>

      {/* Search and Filter Section */}
      <div className="mb-8 flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search by title or director..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Genre Filter */}
        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre === "All" ? "All Genres" : genre}
            </option>
          ))}
        </select>
      </div>

      {/* Results Count */}
      <p className="text-gray-400 mb-4">
        Showing {filteredMovies.length} of {movies.length} movies
      </p>

      {/* Movies Grid */}
      {filteredMovies.length === 0 ? (
        <div className="text-center text-gray-400 mt-10">
          <p className="text-xl">No movies found</p>
          <p className="mt-2">Try adjusting your search or filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMovies.map((movie) => (
            <Link
              key={movie._id}
              to={`/movies/${movie._id}`}
              className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition duration-300 shadow-lg hover:shadow-2xl"
            >
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-96 object-cover"
              />

              <div className="p-4">
                <h3 className="text-xl font-semibold text-white mb-2 truncate">
                  {movie.title}
                </h3>

                <div className="flex justify-between items-center text-gray-400 text-sm mb-2">
                  <span>{movie.year}</span>
                  <span className="bg-gray-700 px-2 py-1 rounded">
                    {movie.genre}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mb-2 truncate">
                  Dir: {movie.director}
                </p>

                {movie.averageRating > 0 && (
                  <div className="flex items-center">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-white ml-1 font-semibold">
                      {movie.averageRating.toFixed(1)}
                    </span>
                    <span className="text-gray-500 ml-1 text-sm">
                      ({movie.reviewCount})
                    </span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
