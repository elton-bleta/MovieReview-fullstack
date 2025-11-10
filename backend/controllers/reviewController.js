const Review = require("../models/Review");
const Movie = require("../models/Movie");

// @get all reviews for a movie --> access  Public
const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId })
      .populate("user", "name avatar") // Include user name and avatar
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};

//create a review --> private (must be logged in)
const createReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const movie = await Movie.findById(req.params.movieId);

    if (!movie) {
      return res.status(404).json({
        success: false,
        error: "Movie not found",
      });
    }

    //Check if user already reviewed this movie
    const alreadyReviewed = await Review.findOne({
      movie: req.params.movieId,
      user: req.user.id, //From auth middleware
    });

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        error: "You have already reviewed this movie",
      });
    }

    //Create review
    const review = await Review.create({
      movie: req.params.movieId,
      user: req.user.id,
      rating,
      comment,
    });

    //Update movie's average rating and review count
    await updateMovieRating(req.params.movieId);

    await review.populate("user", "name avatar");

    res.status(201).json({
      success: true,
      message: "Review created successfully",
      data: review,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: "Server Error: Could not create review",
    });
  }
};

//update a review --> private (must be review owner)
const updateReview = async (req, res) => {
  try {
    let review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        error: "Review not found",
      });
    }

    //Check if user owns this review
    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: "Not authorized to update this review",
      });
    }

    //Update review
    review = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("user", "name avatar");

    //Update movie rating
    await updateMovieRating(review.movie);

    res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};

//dlete a review --> Private (must be review owner)
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        error: "Review not found",
      });
    }

    // Check if user owns this review
    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: "Not authorized to delete this review",
      });
    }

    const movieId = review.movie;

    await review.deleteOne();

    // Update movie rating
    await updateMovieRating(movieId);

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Server Error",
    });
  }
};

// Helper function to update movie's average rating
const updateMovieRating = async (movieId) => {
  const reviews = await Review.find({ movie: movieId });

  if (reviews.length === 0) {
    await Movie.findByIdAndUpdate(movieId, {
      averageRating: 0,
      reviewCount: 0,
    });
  } else {
    const avgRating =
      reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

    await Movie.findByIdAndUpdate(movieId, {
      averageRating: Math.round(avgRating * 10) / 10, // Round to 1 decimal
      reviewCount: reviews.length,
    });
  }
};

module.exports = {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
};
