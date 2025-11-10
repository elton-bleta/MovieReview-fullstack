const mongoose = require("mongoose");

// Define the Movie Schema (template)
const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
      min: 1800,
      max: new Date().getFullYear() + 5,
    },

    genre: {
      type: String,
      required: true,
      enum: [
        "Action",
        "Comedy",
        "Drama",
        "Horror",
        "Sci-Fi",
        "Romance",
        "Thriller",
        "Other",
      ],
    },

    director: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      maxlength: 1000,
    },

    poster: {
      type: String,
      default: "https://via.placeholder.com/300x450?text=No+Poster", // Default image if none provided
    },

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    // Automatically add createdAt and updatedAt fields
    timestamps: true,
  }
);

// 'Movie' = model name, it will create a 'movies' collection
const Movie = mongoose.model("Movie", movieSchema);

module.exports = Movie;
