const config = require("./config/config");
const connectDB = require("./config/database");
const app = require("./app");
const logger = require("./config/logger");

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT}`)
      logger.info(`Environment: ${config.NODE_ENV}`);

    });

    process.on("SIGTERM", () => {
      console.log("SIGTERM received");

      server.close(async () => {
        await require("mongoose").disconnect();
        process.exit(0);
      });
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();