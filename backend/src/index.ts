import { buildApp } from "./app.js";
import { config } from "./config/index.js";
import { initializeDatabase } from "./database/database.js";

const PORT = config.port;

async function startServer() {
  try {
    await initializeDatabase();

    const app = buildApp();

    app.listen(PORT, () => {
      console.log(`Сервер запущен на http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Ошибка при запуске сервера:", error);
    process.exit(1);
  }
}

startServer();
