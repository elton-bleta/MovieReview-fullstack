const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db"); //Import database connection

dotenv.config(); //Load environment variables from .env file

//Connect to Database
connectDB();

const app = express(); //Create an Express application

//Middleware
app.use(express.json()); //Parse JSON data from requests
app.use(cors()); //Enable CORS (Cross-Origin Resource Sharing)

//Routes
const movieRoutes = require("./routes/movieRoutes");
const authRoutes = require("./routes/authRoutes");
const reviewRoutes = require("./routes/reviewRoutes");

app.use("/api/movies", movieRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Movie Review API!",
    version: "1.0.0",
    endpoints: {
      movies: "/api/movies",
      auth: "/api/auth",
    },
  });
});

//Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
});
