const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { jwtSecret } = require("../config/env");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !/^Bearer\s+[^\s]+$/i.test(authHeader)) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, jwtSecret);
    const user = await User.findById(decoded.id).select("_id userId username displayName tokenVersion");

    if (!user || decoded.tokenVersion !== user.tokenVersion) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = protect;