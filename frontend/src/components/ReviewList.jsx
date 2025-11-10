import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { reviewAPI } from "../services/api";
import ReviewForm from "./ReviewForm";

const ReviewList = ({ reviews, onUpdate, onDelete }) => {
  const { user } = useContext(AuthContext);
  const [editingReview, setEditingReview] = useState(null);

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    try {
      await reviewAPI.deleteReview(reviewId);
      onDelete(); // Refresh reviews in parent
    } catch (error) {
      console.error("Error deleting review:", error);
      alert("Failed to delete review");
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        No reviews yet. Be the first to review this movie!
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review._id}>
          {/* Check if this review is being edited */}
          {editingReview?._id === review._id ? (
            <ReviewForm
              movieId={review.movie}
              existingReview={review}
              onSuccess={() => {
                setEditingReview(null);
                onUpdate();
              }}
            />
          ) : (
            // Display Review
            <div className="bg-gray-800 p-6 rounded-lg">
              {/* User Info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <img
                    src={review.user.avatar}
                    alt={review.user.name}
                    className="w-12 h-12 rounded-full mr-3"
                  />
                  <div>
                    <p className="text-white font-semibold">
                      {review.user.name}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {new Date(review.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                {/* Edit/Delete Buttons (only for review owner) */}
                {user && user._id === review.user._id && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingReview(review)}
                      className="text-blue-500 hover:text-blue-400 px-3 py-1 rounded border border-blue-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="text-red-500 hover:text-red-400 px-3 py-1 rounded border border-red-500"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>

              {/* Rating Stars */}
              <div className="mb-3">
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    className={`text-2xl ${
                      index < review.rating
                        ? "text-yellow-500"
                        : "text-gray-600"
                    }`}
                  >
                    ★
                  </span>
                ))}
                <span className="text-gray-400 ml-2">{review.rating} / 5</span>
              </div>

              {/* Review Comment */}
              <p className="text-gray-300 leading-relaxed">{review.comment}</p>

              {/* Updated indicator */}
              {review.createdAt !== review.updatedAt && (
                <p className="text-gray-500 text-sm mt-3 italic">(edited)</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
