const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateRegistration = ({ userId, username, email, password, displayName }) => {
  const values = { userId, username, email, password, displayName };

  if (Object.values(values).some((value) => typeof value !== "string" || value.trim() === "")) {
    return "All registration fields are required";
  }

  if (!emailPattern.test(email)) {
    return "A valid email address is required";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters long";
  }

  return null;
};

const validateLogin = ({ email, password }) => {
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return "Email and password are required";
  }

  if (!emailPattern.test(email.trim())) {
    return "A valid email address is required";
  }

  return null;
};

const publicUser = (user) => ({
  id: user._id,
  userId: user.userId,
  username: user.username,
  displayName: user.displayName,
});

// Register
const register = async (req, res) => {
  try {
    const { userId, username, email, password, displayName } = req.body;
    const validationError = validateRegistration({ userId, username, email, password, displayName });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();
    const normalizedUserId = userId.trim();
    const normalizedDisplayName = displayName.trim();

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [
        { userId: normalizedUserId },
        { username: normalizedUsername },
        { email: normalizedEmail },
      ],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      userId: normalizedUserId,
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
      displayName: normalizedDisplayName,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: publicUser(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A user with these details already exists" });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Invalid registration data" });
    }

    console.error("Registration failed", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const validationError = validateLogin({ email, password });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    // Find user
    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, userId: user.userId, tokenVersion: user.tokenVersion },
      jwtSecret,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Login failed", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Invalidate all tokens issued before this logout.
const logout = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user.id, { $inc: { tokenVersion: 1 } });
    return res.status(204).send();
  } catch (error) {
    console.error("Logout failed", error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  register,
  login,
  logout,
};