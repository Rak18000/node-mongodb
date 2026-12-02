const jwt = require("jsonwebtoken");

const authService = require("../services/auth.service");
const config = require("../config/config");
const ApiResponse = require("../utils/ApiResponse");
const asyncHandler = require("../utils/asyncHandler");

const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN }
  );
};

const register = asyncHandler(async (req, res) => {
  const user = await authService.registerUser(req.body);

  const token = generateToken(user._id);

  res.status(201).json(
    new ApiResponse(201, "User registered successfully", {
      user,
      token,
    })
  );
});

const login = asyncHandler(async (req, res) => {
  const user = await authService.loginUser(req.body);

  const token = generateToken(user._id);

  res.status(200).json(
    new ApiResponse(200, "Login successful", {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    })
  );
});

module.exports = {
  register,
  login,
};
