const express = require("express");
const router = express.Router();

// Import controller functions
const {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

// Define routes
const reviewRouter = require("./reviewRoutes");
router.use("/:movieId/reviews", reviewRouter);

router.route("/").get(getAllMovies).post(createMovie);

router.route("/:id").get(getMovieById).put(updateMovie).delete(deleteMovie);

module.exports = router;
