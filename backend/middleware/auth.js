const jwt = require("jsonwebtoken");
const User = require("../models/User");

//middleware to protect routes
const protect = async (req, res, next) => {
  let token;

  //Check if token exists in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    //extract token from "Bearer TOKEN_HERE"
    token = req.headers.authorization.split(" ")[1];
  }

  //Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      error: "Not authorized to access this route",
    });
  }

  try {
    //Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //Find user by ID from token
    req.user = await User.findById(decoded.id).select("-password");

    //Continue to next middleware/controller
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: "Not authorized, token failed",
    });
  }
};

module.exports = { protect };
