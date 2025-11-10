import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { movieAPI, reviewAPI } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import ReviewForm from "../components/ReviewForm";
import ReviewList from "../components/ReviewList";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Fetch movie and reviews when component loads
  useEffect(() => {
    fetchMovieAndReviews();
  }, [id]);

  const fetchMovieAndReviews = async () => {
    try {
      setLoading(true);

      // Fetch movie details and reviews in parallel
      const [movieResponse, reviewsResponse] = await Promise.all([
        movieAPI.getMovieById(id),
        reviewAPI.getReviews(id),
      ]);

      setMovie(movieResponse.data);
      setReviews(reviewsResponse.data);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setError("Failed to load movie details");
      setLoading(false);
    }
  };

  // Refresh reviews after creating/updating/deleting
  const refreshReviews = async () => {
    try {
      const response = await reviewAPI.getReviews(id);
      setReviews(response.data);

      // Also refresh movie to update average rating
      const movieResponse = await movieAPI.getMovieById(id);
      setMovie(movieResponse.data);
    } catch (error) {
      console.error("Error refreshing reviews:", error);
    }
  };

  if (loading) {
    return (
      <div className="text-center text-white text-xl mt-20">
        Loading movie details...
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="text-center mt-20">
        <p className="text-red-500 text-xl mb-4">
          {error || "Movie not found"}
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate("/")}
        className="text-blue-500 hover:text-blue-400 mb-6 flex items-center"
      >
        ← Back to Movies
      </button>

      {/* Movie Details Section */}
      <div className="bg-gray-800 rounded-lg overflow-hidden">
        <div className="md:flex">
          {/* Movie Poster */}
          <div className="md:w-1/3">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Movie Info */}
          <div className="md:w-2/3 p-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              {movie.title}
            </h1>

            <div className="flex flex-wrap gap-4 mb-4">
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded">
                {movie.year}
              </span>
              <span className="bg-blue-600 text-white px-3 py-1 rounded">
                {movie.genre}
              </span>
            </div>

            <div className="mb-4">
              <p className="text-gray-400 text-sm mb-1">Directed by</p>
              <p className="text-white text-lg">{movie.director}</p>
            </div>

            {/* Rating */}
            <div className="mb-6">
              {movie.averageRating > 0 ? (
                <div className="flex items-center">
                  <span className="text-yellow-500 text-3xl">⭐</span>
                  <span className="text-white text-3xl ml-2 font-bold">
                    {movie.averageRating.toFixed(1)}
                  </span>
                  <span className="text-gray-400 ml-2">/ 5.0</span>
                  <span className="text-gray-500 ml-4">
                    ({movie.reviewCount}{" "}
                    {movie.reviewCount === 1 ? "review" : "reviews"})
                  </span>
                </div>
              ) : (
                <p className="text-gray-400">No reviews yet</p>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-2">
                Overview
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Write Review Button */}
            {isAuthenticated && (
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                {showReviewForm ? "Cancel" : "Write a Review"}
              </button>
            )}

            {!isAuthenticated && (
              <p className="text-gray-400 italic">
                Please login to write a review
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="mt-8">
          <ReviewForm
            movieId={id}
            onSuccess={() => {
              setShowReviewForm(false);
              refreshReviews();
            }}
          />
        </div>
      )}

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-3xl font-bold text-white mb-6">
          Reviews ({reviews.length})
        </h2>
        <ReviewList
          reviews={reviews}
          onUpdate={refreshReviews}
          onDelete={refreshReviews}
        />
      </div>
    </div>
  );
};

export default MovieDetails;
