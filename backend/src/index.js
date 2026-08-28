const { port } = require("./config/env");
const app = require("./app");
const { connectDB } = require("./config/db");

const startServer = async () => {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to start server", error.message);
    process.exit(1);
  }
};

startServer();