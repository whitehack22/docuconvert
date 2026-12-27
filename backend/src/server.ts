import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, env.HOST, () => {
  console.log(
    `DocuConvert API running at http://${env.HOST}:${env.PORT}`,
  );

  console.log(`Environment: ${env.NODE_ENV}`);
});

// Graceful shutdown
function shutdown(signal: string) {
  console.log(`${signal} received. Shutting down server...`);

  server.close((error) => {
    if (error) {
      console.error("Error during server shutdown:", error);
      process.exitCode = 1;
      return;
    }

    console.log("Server closed successfully.");
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));