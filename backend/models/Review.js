const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie", //Links to Movie model
      required: true,
    },
    //Reference to User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", //Links to User model
      required: true,
    },

    //Rating
    rating: {
      type: Number,
      required: [true, "Please provide a rating"],
      min: 1,
      max: 5,
    },

    // Review text
    comment: {
      type: String,
      required: [true, "Please provide a comment"],
      minlength: [10, "Comment must be at least 10 characters"],
      maxlength: [500, "Comment cannot exceed 500 characters"],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent user from submitting multiple reviews for same movie
reviewSchema.index({ movie: 1, user: 1 }, { unique: true });

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
