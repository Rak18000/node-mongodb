const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");

const registerUser = async (payload) => {
  const { name, email, password } = payload;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  return User.findById(user._id);
};

const loginUser = async (payload) => {
  const { email, password } = payload;

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "Account is inactive");
  }

  return user;
};

module.exports = {
  registerUser,
  loginUser,
};