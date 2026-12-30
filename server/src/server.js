import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const { MONGODB_URI } = process.env;
if (!MONGODB_URI) throw new Error("Set MONGODB_URI in .env");

async function startServer() {
  await connectDatabase(MONGODB_URI);
  app.listen(5000, () => console.log("API on http://localhost:5000"));
}

startServer().catch((error) => {
  console.error("Failed to start API:", error.message);
  process.exitCode = 1;
});
