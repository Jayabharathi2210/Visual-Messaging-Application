const express = require("express");

const app = express();

// Middleware
app.use(express.json());

const authRoutes = require("./routes/authRoutes");

// Routes
app.use("/api/auth", authRoutes);
// app.use("/api/users", userRoutes);

app.use((error, req, res, next) => {
	if (error instanceof SyntaxError && error.status === 400 && error.type === "entity.parse.failed") {
		return res.status(400).json({ message: "Request body must contain valid JSON" });
	}

	console.error("Unhandled request error", error);
	return res.status(500).json({ message: "Server error" });
});

module.exports = app;