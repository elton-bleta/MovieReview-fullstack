import { useState } from "react";
import { reviewAPI } from "../services/api";

const ReviewForm = ({ movieId, onSuccess, existingReview = null }) => {
  const [formData, setFormData] = useState({
    rating: existingReview?.rating || 5,
    comment: existingReview?.comment || "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (formData.comment.trim().length < 10) {
      setError("Review must be at least 10 characters long");
      return;
    }

    try {
      setLoading(true);

      if (existingReview) {
        await reviewAPI.updateReview(existingReview._id, formData);
      } else {
        await reviewAPI.createReview(movieId, formData);
      }

      setLoading(false);
      onSuccess(); // Callback to parent component
    } catch (error) {
      console.error("Error submitting review:", error);
      setError(error.response?.data?.error || "Failed to submit review");
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h3 className="text-2xl font-semibold text-white mb-4">
        {existingReview ? "Edit Your Review" : "Write Your Review"}
      </h3>

      {error && (
        <div className="bg-red-500 text-white p-3 rounded mb-4">{error}</div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Rating Input */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-2">
            Rating: {formData.rating} / 5
          </label>
          <input
            type="range"
            name="rating"
            min="1"
            max="5"
            value={formData.rating}
            onChange={handleChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-gray-500 text-sm mt-1">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
        </div>

        {/* Star Display */}
        <div className="mb-4 text-3xl">
          {[...Array(5)].map((_, index) => (
            <span
              key={index}
              className={
                index < formData.rating ? "text-yellow-500" : "text-gray-600"
              }
            >
              ★
            </span>
          ))}
        </div>

        {/* Comment Textarea */}
        <div className="mb-4">
          <label className="block text-gray-300 mb-2">Your Review</label>
          <textarea
            name="comment"
            value={formData.comment}
            onChange={handleChange}
            rows="5"
            className="w-full px-4 py-2 bg-gray-700 text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Share your thoughts about this movie... (minimum 10 characters)"
            required
          />
          <p className="text-gray-500 text-sm mt-1">
            {formData.comment.length} / 500 characters
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading
            ? "Submitting..."
            : existingReview
            ? "Update Review"
            : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
