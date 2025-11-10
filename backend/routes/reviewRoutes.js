const express = require("express");
const router = express.Router({ mergeParams: true }); // Important for nested routes

const {
  getReviews,
  createReview,
  updateReview,
  deleteReview,
} = require("../controllers/reviewController");

const { protect } = require("../middleware/auth");

// Routes for /api/movies/:movieId/reviews
router.route("/").get(getReviews).post(protect, createReview); // Must be logged in

// Routes for /api/reviews/:id
router.route("/:id").put(protect, updateReview).delete(protect, deleteReview);

module.exports = router;
